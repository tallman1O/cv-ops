import chalk from "chalk";
import ora from "ora";

export const spinner = ora(`Loading ${chalk.red('unicorns')}`).start();