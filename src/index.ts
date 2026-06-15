import { Command } from "commander";
import gradient from "gradient-string";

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
