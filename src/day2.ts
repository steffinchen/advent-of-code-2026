import { Day } from './day.type.js';
import { isEquals } from './helper.js';

export class Day2 implements Day {

  waypoints = "roygbv";

  part1 = (input: string[]) => {
    const program = input[0];

    return this.calcProgram(program.split(''));
  };

  part2 = (input: string[]) => {
    //ideal sort order: rvbgyo
    const order = "rvbgyo".split('');
    const program = input[0];

    const idealProgram = program.split('').sort((a, b) => {
      return order.indexOf(a) - order.indexOf(b);
    });
    return this.calcProgram(idealProgram);
  };

  calcProgram = (program: string[]) => {
    return program.reduce((acc, curr) => {
      const distance = this.getDistance(acc.pos, curr);
      return { pos: curr, sum: acc.sum + distance };
    }, { pos: 'r', sum: 0 })
      .sum;
  }

  getDistance = (a: string, b: string) => {
    if (a === b) {
      return this.waypoints.length;
    }
    const ia = this.waypoints.indexOf(a);
    const ib = this.waypoints.indexOf(b);

    if (ia < ib) {
      return ib - ia;
    }
    return ib - ia + this.waypoints.length;
  }

  testPart1 = () => {
    const example: string[] = ["obbvb"];
    const sampleResult = this.part1(example);
    isEquals(16, sampleResult);
    isEquals(11, this.part1(["roygbv"]));
    isEquals(30, this.part1(["vbgyor"]));
    isEquals(35, this.part1(["vvvvvv"]));
  };

  testPart2 = () => {
    isEquals(32, this.part2(["rybryb"]));
    isEquals(33, this.part2(["vrvbvg"]));
    isEquals(55, this.part2(["groovyyoyo"]));
    isEquals(103, this.part2(["roygbvroygbvroygbv"]));
  };
}