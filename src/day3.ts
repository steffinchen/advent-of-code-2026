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

        //check all potential squares (len = 1, len = 2, ...)
        //if current square is tree and coors = x,y, then 
        //for a square, coords x,y+len ; x+len,y ; x+len,y+len all need to be trees
        //so for, so easy

        //now, also check rotated squares
        //manhattan distance??
        //top-left: x+len,y+off ; bottom-right: x-off,y+len ; bottom left: x+len-off,y+len

        console.log(`checking all with y=${y}, x=${x}`);

        for (let len = 1; len < max; len++) {

          for (let off = 0; off < len; off++) {

            // if (off == 1 && len == 4) {
            //   console.log(`y=${y}, x=${x}, `) //0, 1
            //   console.log(`topRight = input[${y + off}][${x + len - off}];`); //1, 4
            //   console.log(`bottomRight = input[${y + len}][${x + len - (2 * off)}];`); //4, 3
            //   console.log(`bottomLeft = input[${y + len - off}][${x - off}]`); // 3, 0
            // }

            try {
              const topRight = input[y + off][x + len - off];
              const bottomRight = input[y + len][x + len - (2 * off)];
              const bottomLeft = input[y + len - off][x - off];
              if (topRight == "#" && bottomRight == "#" && bottomLeft == "#") {
                // console.log(`found square:`);
                // console.log(` y=${y}, x=${x}, `)
                // console.log(` topRight = input[${y + off}][${x + len - off}];`);
                // console.log(` bottomRight = input[${y + len}][${x + len - (2 * off)}];`);
                // console.log(` bottomLeft = input[${y + len - off}][${x - off}]`);
                count++;
              }
            } catch (err) {
              //console.log(err);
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
