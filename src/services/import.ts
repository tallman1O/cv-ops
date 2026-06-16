import chalk from "chalk";
import { Command } from "commander";
import inquirer from "inquirer";
import ora from "ora";
import { resolve } from "path";
import { existsSync, readFileSync } from "fs";
import { expandTilde } from "../utils/get-absolute-path";
import { PDFParse } from "pdf-parse";
import { extractResumeFromText } from "./parse-resume"
import { saveResume } from "../types/resume"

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
    const spinner = ora("Reading resume...").start();

    try {
      const dataBuffer = readFileSync(fullPath);
      const parser = new PDFParse({ data: dataBuffer });
      const result = await parser.getText();
      await parser.destroy();

      spinner.text = "Extracting structured data with AI...";
      const resume = await extractResumeFromText(result.text);

      saveResume(resume);

      spinner.succeed(chalk.green(`Resume imported and saved to data/resume.json`));
    } catch (error) {
      spinner.fail(chalk.red("Failed to import resume."));
      throw error;
    }
  });