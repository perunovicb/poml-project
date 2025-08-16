const fs = require('fs');
const yaml = require('js-yaml');

class POMLParser {
  constructor() {
    this.workflows = new Map();
  }

  /**
   * Parse a POML file and return the parsed structure
   * @param {string} filePath - Path to the POML file
   * @returns {Object} Parsed POML structure
   */
  parseFile(filePath) {
    try {
      const fileContent = fs.readFileSync(filePath, 'utf8');
      return this.parseContent(fileContent);
    } catch (error) {
      throw new Error(`Error reading POML file: ${error.message}`);
    }
  }

  /**
   * Parse POML content string
   * @param {string} content - POML content as string
   * @returns {Object} Parsed POML structure
   */
  parseContent(content) {
    try {
      const parsed = yaml.load(content);
      this.validatePOML(parsed);
      return parsed;
    } catch (error) {
      throw new Error(`Error parsing POML content: ${error.message}`);
    }
  }

  /**
   * Validate POML structure
   * @param {Object} poml - Parsed POML object
   */
  validatePOML(poml) {
    if (!poml.version) {
      throw new Error('POML file must specify a version');
    }
    
    if (!poml.workflow || !Array.isArray(poml.workflow)) {
      throw new Error('POML file must contain a workflow array');
    }

    if (!poml.variables) {
      throw new Error('POML file must define variables');
    }

    // Validate workflow steps
    poml.workflow.forEach((step, index) => {
      if (!step.step || !step.name || !step.prompt) {
        throw new Error(`Invalid workflow step at index ${index}`);
      }
    });
  }

  /**
   * Get workflow step by name
   * @param {Object} poml - Parsed POML object
   * @param {string} stepName - Name of the step to find
   * @returns {Object|null} The workflow step or null if not found
   */
  getWorkflowStep(poml, stepName) {
    return poml.workflow.find(step => step.step === stepName) || null;
  }

  /**
   * Get variable definition
   * @param {Object} poml - Parsed POML object
   * @param {string} variableName - Name of the variable
   * @returns {Object|null} The variable definition or null if not found
   */
  getVariable(poml, variableName) {
    return poml.variables[variableName] || null;
  }

  /**
   * Render prompt with variables
   * @param {string} prompt - The prompt template
   * @param {Object} variables - Variables to substitute
   * @returns {string} Rendered prompt
   */
  renderPrompt(prompt, variables) {
    let rendered = prompt;
    
    // Replace {{variable}} placeholders with actual values
    Object.keys(variables).forEach(key => {
      const regex = new RegExp(`{{${key}}}`, 'g');
      rendered = rendered.replace(regex, variables[key]);
    });
    
    return rendered;
  }
}

module.exports = POMLParser; 