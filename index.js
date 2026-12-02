import _ from 'lodash';
import dayjs from 'dayjs';
import chalk from 'chalk';

console.log(_.chunk([1, 2, 3, 4, 5], 2));
console.log(_.capitalize('mern stack'));
console.log(dayjs().format('DD MMM YYYY, HH:mm'));
console.log(chalk.green('npm module working'));
