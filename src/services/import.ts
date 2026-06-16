import chalk from "chalk";
import { Command } from "commander";
import inquirer from "inquirer";
import { resolve } from "path";
import { existsSync, readFileSync } from "fs";
import { expandTilde } from "../utils/get-absolute-path";
import { PDFParse } from "pdf-parse";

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
            console.log(chalk.red("Failed to load resume: ", error));
            throw error;
          }
        },
      },
    ]);

    const fullPath = resolve(expandTilde(answers.path.trim()));
    const dataBuffer = readFileSync(fullPath);
    const parser = new PDFParse({ data: dataBuffer });
    const result = await parser.getText();

    await parser.destroy();
    console.log(result.text);

    console.log(chalk.green(`✔ Resume loaded from ${fullPath}`));
  });
