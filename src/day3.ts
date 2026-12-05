import { forEach } from 'lodash';
import { Day } from './day.type.js';
import { isEquals } from './helper.js';

export class Day3 implements Day {
  part1 = (input: string[]) => {
    //for each tree (except last col, and last row)
    //  for each tree on same row (+x)
    //     and for each tree on same col (+y)
    //       check if there is one in the opposite corner (n+x, n+y) -> if yes, count++

    let count = 0;
    for (let y = 0; y < input.length - 1; y++) {
      const line = input[y].split('');
      for (let x = 0; x < line.length - 1; x++) {
        const el = line[x];
        if (el != '#') {
          continue;
        }
        //other trees om same row, column
        const tr = line.map((c, i) => ({ isTree: c === '#', i })).filter(it => it.isTree && it.i > x).map(it => it.i);
        let tc = [];
        for (let y1 = y + 1; y1 < input.length; y1++) {
          if (input[y1][x] === '#') {
            tc.push(y1);
          }
        }
        for (let x1 of tr) {
          for (let y1 of tc) {
            if ((y1 - y) === (x1 - x) && input[y1][x1] === '#') {
              count++;
            }
          }
        }
      }
    }
    return count;
  };

  part2 = (input: string[]) => {
    const max = input[0].length;
    let count = 0;
    for (let y = 0; y < input.length - 1; y++) {
      const line = input[y].split('');
      for (let x = 0; x < line.length - 1; x++) {
        if (line[x] != "#") {
          continue;
        }

        for (let len = 1; len < Math.max(max - x, max - y); len++) {
          for (let off = 0; off < len; off++) {

            const topRightY = y + off;
            const topRightX = x + len - off;
            const bottomRightY = y + len;
            const bottomRightX = x + len - (2 * off);
            const bottomLeftY = y + len - off;
            const bottomLeftX = x - off;

            const allCoors = [topRightX, topRightY, bottomRightY, bottomRightX, bottomLeftY, bottomLeftX];

            if (allCoors.some(it => it < 0 || it >= max)) {
              continue;
            }

            const topRight = input[topRightY][topRightX];
            const bottomRight = input[bottomRightY][bottomRightX];
            const bottomLeft = input[bottomLeftY][bottomLeftX];
            if (topRight == "#" && bottomRight == "#" && bottomLeft == "#") {
              count++;
            }
          }
        }
      }
    }
    return count;
  };

  testPart1 = () => {
    isEquals(1, this.part1(["#...#", ".....", ".....", ".....", "#...#",]));
    isEquals(1, this.part1(["#.###", ".##.#", "##.##", ".#.#.", ".##.#"]));
    isEquals(1, this.part1([".....", ".....", ".##..", ".##..", "....."]));
    isEquals(5, this.part1(["#.#.#", ".....", "#.#.#", ".....", "#.#.#"]));
    isEquals(30, this.part1(["#####", "#####", "#####", "#####", "#####"]));
  };

  testPart2 = () => {
    isEquals(1, this.part1(["#...#", ".....", ".....", ".....", "#...#",]));
    isEquals(1, this.part2([".#...", "....#", ".....", "#....", "...#."]));
    isEquals(1, this.part2(["..#..", ".....", "#...#", ".....", "..#.."]));
    isEquals(6, this.part2(["#..#..#", ".......", ".......", "#..#..#", ".......", ".......", "#..#..#"]));
    isEquals(196, this.part2(["#######", "#######", "#######", "#######", "#######", "#######", "#######"]));
  };
}
