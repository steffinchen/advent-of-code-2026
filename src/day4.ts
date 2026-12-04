import _ from 'lodash';
import { Day } from './day.type.js';
import { isEquals, sum } from './helper.js';

export class Day4 implements Day {
  part1 = (input: string[]) => {
    return input.map(line => this.findInstructionCount(line)).reduce(sum);
  };

  findInstructionCount(barcode: string) {
    const uniqueLetters = _.uniq(barcode);
    //all the same letters requires only 1 instruciton
    if (uniqueLetters.length === 1) {
      return 1;
    }
    //one letter except question marks also on1y 1
    if (_.uniq(barcode.replaceAll("?", "")).length === 1) {
      return 1;
    }

    const minInstructionCount = this.getMinInstructions(uniqueLetters);

    //make slices of length min instructions
    //are all either the same or have question mark? (or incomplete at the end -> fill with ? to be fully divisible)
    // yes, return count
    // no, increase instruction count and repeat

    let count = minInstructionCount;
    let done = false;
    while (!done) {
      const slices = this.createSlices(barcode, count);
      let allPositionsMatch = true;
      //check all positions
      for (let i = 0; i < count; i++) {
        const elements = slices.map(slice => slice[i]);

        //if all element same or ?, all good
        if (_.uniq(elements.filter(el => el != "?")).length > 1) {
          allPositionsMatch = false;
          //if different, break early
          break;
        }
      }
      if (allPositionsMatch) {
        done = true;
      } else {
        count++;
        if (count === barcode.length) {
          //end of barcode; no repeat found
          done = true;
        }
      }
    }

    return count;
  }

  createSlices(barcode: string, length: number): string[] {
    const chunks = _.chunk(barcode.split(""), length);
    return chunks.map(c => {
      let s = c.join("");
      if (s.length < length) {
        s = _.padEnd(s, length, "?");
      }
      return s;
    })
  }

  getMinInstructions(uniqLetters: string[]) {
    return uniqLetters.includes("?") ? uniqLetters.length - 1 : uniqLetters.length;
  }

  part2 = (input: string[]) => {
    return this.findInstructionCount(input.join(""));
  };

  testPart1 = () => {
    const example: string[] = ["rgbrgbrgbr", "?rv", "o??v???y", "??bg?v??", "??b?????", "???"];

    isEquals(1, this.findInstructionCount(example[5]));
    isEquals(1, this.findInstructionCount(example[4]));
    isEquals(3, this.findInstructionCount(example[0]));
    isEquals(2, this.findInstructionCount(example[1]));
    isEquals(5, this.findInstructionCount(example[2]));
    isEquals(4, this.findInstructionCount(example[3]));

    isEquals(16, this.part1(example));

  };

  testPart2 = () => {
    const example: string[] = ["rro??", "?g", "?g???", "??r?????", "??g?", "??", "yy?v?o", "???v", "b?g??", "?y??v?or", "????r?o", "??", "?????", "?r??v?r"];
    const sampleResult = this.part2(example);
    isEquals(16, sampleResult);
  };
}