import chalk from "chalk";
import { Command } from "commander";
import inquirer from "inquirer";
import os from "os";
import { resolve } from "path";
import { existsSync, readFileSync } from "fs";

const expandTilde = (path: string): string => {
  const trimmed = path.trim();
  if (trimmed.startsWith("~")) {
    return trimmed.replace("~", os.homedir());
  }
  if (trimmed.startsWith("/")) {
    return trimmed; // already absolute, leave as-is
  }
  return resolve(os.homedir(), trimmed); // relative input, assume relative to home
};


export const ImportCommand = new Command("import")
  .description("Import your resume in .pdf format.")
  .action(async () => {
    const answers = await inquirer.prompt([
      {
        type: "input",
        name: "path",
        message: "Enter path to your resume:",
        default: "~/",
        validate: async (input: string) => {
          const resumePath = resolve(expandTilde(input.trim()));

          try {
            if (!existsSync(resumePath)) {
              return "File not found at that path.";
            }

            const buffer = readFileSync(resumePath);
            const isPdf = buffer.subarray(0, 4).toString() === "%PDF";
            if (!isPdf) {
              return "File is not a valid PDF.";
            }

            return true;
          } catch (error) {
            return "File not found or unreadable at that path.";
          }

        },
      },
    ]);
    
    const fullPath = resolve(expandTilde(answers.path.trim()));
    const dataBuffer = readFileSync(fullPath);

    console.log(chalk.green(`✔ Resume loaded from ${fullPath}`));
  });
