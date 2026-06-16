#!/usr/bin/env node

import { Command } from "commander";
import gradient from "gradient-string";
import { select } from "@inquirer/prompts";
import { ImportCommand } from "./services/import";

const program = new Command();

program.name("cv-ops").description("").version("0.0.1");

const programName = gradient(["pink", "blue"]).multiline(`
                                                                                                                       
 ░███████  ░██    ░██          ░███████  ░████████   ░███████  
░██    ░██ ░██    ░██ ░██████ ░██    ░██ ░██    ░██ ░██        
░██         ░██  ░██          ░██    ░██ ░██    ░██  ░███████  
░██    ░██   ░██░██           ░██    ░██ ░███   ░██        ░██ 
 ░███████     ░███             ░███████  ░██░█████   ░███████  
                                         ░██                   
                                         ░██                   
                                                               
`);

const main = async () => {
  try {
    console.log(programName);

    program.addCommand(ImportCommand);

    // If a command was supplied, let Commander handle it.
    if (process.argv.length > 2) {
      await program.parseAsync(process.argv);
      return;
    }

    // Otherwise show the interactive menu.
    const selectedOperation = await select({
      message: "Select an operation to perform",
      choices: [
        {
          name: "Edit for projects",
          value: "project",
          description: "Tailor your projects section",
        },
        {
          name: "Edit for experience",
          value: "experience",
          description: "Tailor your experience section",
        },
        {
          name: "Edit for job description",
          value: "jd",
          description: "Tailor resume to a job description",
        },
        {
          name: "Make ATS friendly",
          value: "ats",
          description: "Improve ATS compatibility",
        },
      ],
    });

    console.log("Selected:", selectedOperation);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

main()
