import { Day } from './day.type.js';
import { isEquals } from './helper.js';

export class Day1 implements Day {
  part1 = (input: string[]) => {
    const sorted = this.countedAndSorted(input);
    const top3 = sorted.slice(0, 3);
    return this.multiply(top3);
  }

  part2 = (input: string[]) => {
    const sorted = this.countedAndSorted(input);
    const last3 = sorted.slice(-3, sorted.length);
    return this.multiply(last3);
  };

  multiply = (array: [string, number][]) => {
    return array.reduce((acc, [key, _]) => {
      return acc * (Number.parseInt(key));
    }, 1);
  }

  countedAndSorted = (input: string[]) => {
    const m = new Map<string, number>();
    input.forEach(l => {
      let count = m.getOrInsert(l, 0);
      count++;
      m.set(l, count);
    });
    return m.entries().toArray().sort((a, b) => {
      return b[1] - a[1];
    });
  }

  testPart1 = () => {
    const example: string[] = ["57", "57", "55", "57", "76", "78", "57", "45", "43", "78", "43", "76", "43", "78", "57", "45", "57", "76", "43", "43", "76"];
    const sampleResult = this.part1(example);
    isEquals(186276, sampleResult);
  };

  testPart2 = () => {
    const example: string[] = ["57", "57", "55", "57", "76", "78", "57", "45", "43", "78", "43", "76", "43", "78", "57", "45", "57", "76", "43", "43", "76"];
    const sampleResult = this.part2(example);
    isEquals(193050, sampleResult);
  };
}