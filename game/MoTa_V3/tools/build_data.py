#!/usr/bin/env python3
"""Build js/data.js from the original MoTa data files.

Run from the project root:
    python tools/build_data.py
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "Data"
OUT = ROOT / "js" / "data.js"

START_FLOOR = 1
START_POS = [6, 10]

# The original maps contain a few unconnected / special rooms.  Add the
# missing up-stairs so the tower can be climbed linearly, and turn the final
# star room into a proper boss chamber.
STAIR_PATCHES = {
    10: (10, 1),   # missing up-stair, placed next to the down-stair
    40: (10, 11),
    44: (10, 1),
    49: (11, 2),
}

TILE_NAMES = {
    0: "路", 1: "棕墙", 4: "岩浆", 5: "冰块", 6: "星河",
    7: "黄门", 8: "蓝门", 9: "红门", 10: "上楼", 11: "下楼",
    12: "铁门", 13: "机关守卫门", 14: "隐藏墙", 15: "空图片",
    16: "空白", 17: "暗墙", 20: "黄钥匙", 21: "蓝钥匙",
    22: "红钥匙", 23: "万能钥匙", 24: "红水晶", 25: "蓝水晶",
    28: "红血瓶", 29: "蓝血瓶", 40: "铁剑", 41: "银剑",
    42: "骑士剑", 43: "圣剑", 44: "神圣剑", 45: "铁盾",
    46: "银盾", 47: "骑士盾", 48: "圣盾", 49: "神圣盾",
    50: "怪物图册", 51: "记事本", 52: "楼层飞行器", 53: "冰符咒",
    54: "十字架", 55: "双倍金币", 56: "屠龙剑", 57: "地震卷轴",
    58: "炸药", 59: "圣水", 60: "镐", 61: "飞行器", 62: "飞行器上",
    63: "飞行器下", 64: "多功能钥匙", 95: "商店", 96: "商店",
    97: "商店", 100: "主角左", 101: "主角上", 102: "主角右",
    103: "主角下", 105: "绿史莱姆", 106: "红史莱姆", 107: "小蝙蝠",
    108: "初级法师", 109: "骷髅士兵", 110: "骷髅人", 111: "中级卫兵",
    112: "初级卫兵", 113: "骷髅队长", 114: "魔法警卫", 115: "假魔王",
    116: "大史莱姆", 117: "兽人", 118: "大蝙蝠", 119: "高级法师",
    120: "兽人武士", 121: "史莱姆人", 122: "石头人", 123: "金骑士",
    124: "大乌贼", 125: "鬼战士", 126: "战士", 127: "吸血鬼",
    128: "史莱姆王", 129: "骑士", 130: "吸血蝙蝠", 131: "初级巫师",
    132: "高级巫师", 133: "魔法警卫", 134: "魔王齐诺", 135: "黑暗骑士",
    136: "双手剑士", 137: "高级卫兵", 138: "魔龙", 139: "大法师",
    140: "大乌贼之触", 141: "魔龙之翼", 144: "公主", 145: "小偷",
    146: "老人", 147: "商人", 150: "二楼老人", 151: "二楼商人",
    152: "二楼小偷", 153: "三楼老人", 154: "四楼老人",
    155: "六楼商人", 156: "六楼老人", 157: "七楼商人",
    158: "小偷", 159: "隐藏墙", 201: "魔王事件", 202: "魔王幻影",
    203: "激光特效",
}


def read_text(path: Path, encoding: str) -> str:
    return path.read_text(encoding=encoding)


def parse_floors() -> list[list[list[int]]]:
    raw = read_text(DATA / "Floor" / "FloorData.txt", "utf-8")
    blocks: list[list[list[int]]] = []
    for block in re.split(r"\n\s*\n", raw.strip()):
        rows = []
        for line in block.splitlines():
            nums = [int(x) for x in line.split()]
            if nums:
                rows.append(nums)
        if rows:
            blocks.append(rows)

    for i, rows in enumerate(blocks, 1):
        if len(rows) != 13 or any(len(r) != 13 for r in rows):
            raise ValueError(f"floor block {i} is not 13x13: {len(rows)}")

    # --- Structural patches -------------------------------------------------
    for floor, (r, c) in STAIR_PATCHES.items():
        if blocks[floor][r][c] != 0:
            raise ValueError(
                f"stair patch floor {floor} at {(r, c)} would overwrite "
                f"tile {blocks[floor][r][c]}"
            )
        blocks[floor][r][c] = 10

    # Final chamber: open the sealed room, put the Demon King at its centre,
    # remove the decorative thief and add a return staircase.
    final = blocks[50]
    final[8][6] = 0          # entrance to the inner sanctum
    final[6][6] = 134        # 魔王齐诺
    final[5][6] = 0          # the princess appears here after the fight
    final[11][6] = 11        # down-stair back to 49F

    return blocks


def parse_monsters() -> dict[str, dict]:
    path = DATA / "Monster" / "MonsterData.txt"
    monsters: dict[str, dict] = {}
    for line in read_text(path, "utf-8").splitlines():
        parts = line.split()
        if len(parts) < 6:
            continue
        name = parts[0]
        hp, atk, defense, gold = (int(x) for x in parts[1:5])
        idx = str(int(parts[5]))
        monsters[idx] = {
            "id": int(idx),
            "name": name,
            "hp": hp,
            "atk": atk,
            "def": defense,
            "gold": gold,
        }
    return monsters


def parse_sprites() -> dict[str, dict]:
    path = DATA / "Floor" / "PictureLocation.txt"
    text = read_text(path, "gb18030")
    sprites: dict[str, dict] = {}
    pattern = re.compile(r"^(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+([^\s]+)\s+(\d+)\b")
    for line in text.splitlines():
        m = pattern.match(line.strip())
        if not m:
            continue
        x1, y1, x2, y2 = (int(m.group(i)) for i in range(1, 5))
        idx = str(int(m.group(6)))
        sprites[idx] = {
            "x": x1, "y": y1,
            "w": x2 - x1, "h": y2 - y1,
            "name": m.group(5),
        }
    return sprites


def parse_messages() -> list[str]:
    text = read_text(DATA / "Message.txt", "utf-8")
    return [line.strip() for line in text.splitlines() if line.strip()]


def theme_for(grid: list[list[int]]) -> str:
    lava = sum(row.count(4) for row in grid)
    stars = sum(row.count(6) for row in grid)
    ice = sum(row.count(5) for row in grid)
    if lava >= 12:
        return "熔岩"
    if stars >= 12:
        return "星界"
    if ice >= 12:
        return "冰霜"
    return "石塔"


def main() -> None:
    grids = parse_floors()
    monsters = parse_monsters()
    sprites = parse_sprites()
    messages = parse_messages()

    floors = []
    for i, grid in enumerate(grids):
        theme = theme_for(grid)
        if i == 0:
            name = "序章 · 囚牢"
        elif i == 50:
            name = "塔顶 · 王座"
        else:
            name = f"{i}F · {theme}"
        floors.append({
            "id": i,
            "name": name,
            "theme": theme,
            "grid": grid,
        })

    payload = {
        "meta": {
            "title": "魔塔 · 五十层",
            "startFloor": START_FLOOR,
            "startPos": START_POS,
            "finalFloor": 50,
            "tileNames": {str(k): v for k, v in TILE_NAMES.items()},
        },
        "floors": floors,
        "monsters": monsters,
        "sprites": sprites,
        "messages": messages,
    }

    OUT.parent.mkdir(parents=True, exist_ok=True)
    js = (
        "/* Auto-generated by tools/build_data.py. Do not edit by hand. */\n"
        "window.GAME_DATA = "
        + json.dumps(payload, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    OUT.write_text(js, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)} ({OUT.stat().st_size:,} bytes)")
    print(f"floors={len(floors)} monsters={len(monsters)} sprites={len(sprites)}")


if __name__ == "__main__":
    main()
