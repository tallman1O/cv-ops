#!/usr/bin/env node

import { Command } from "commander";
import gradient from "gradient-string";
import { ImportCommand } from "./commands/import";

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

console.log(programName);

program
  .option("-d, --debug", "output extra debugging information")
  .option("-f, --file <path>", "specify the file to process")
  .option("-t, --timeout <seconds>", "specify the timeout in seconds", "60")
  .option("-v, --verbose", "enable verbose output")

  program.addCommand(ImportCommand); 
  
program.parse()

const options = program.opts();

if (options.debug) {
  console.log("debug mode is active");
  console.log("Options: ", options);
}
