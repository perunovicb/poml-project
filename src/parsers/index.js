const POMLParser = require('./poml-parser');
const path = require('path');

async function main() {
  try {
    console.log('🚀 POML (Microsoft Prompt Orchestration Markup Language) Demo');
    console.log('===========================================================\n');

    // Initialize POML parser
    const parser = new POMLParser();
    
    // Parse the example POML file
    const pomlFilePath = path.join(__dirname, 'example.poml');
    console.log('📖 Parsing POML file...');
    
    const poml = parser.parseFile(pomlFilePath);
    
    console.log('✅ POML file parsed successfully!');
    console.log(`📋 Workflow: ${poml.name}`);
    console.log(`📝 Description: ${poml.description}`);
    console.log(`🔢 Version: ${poml.version}\n`);

    // Display workflow steps
    console.log('🔄 Workflow Steps:');
    poml.workflow.forEach((step, index) => {
      console.log(`  ${index + 1}. ${step.name} (${step.step})`);
      console.log(`     Parameters: max_tokens=${step.parameters.max_tokens}, temperature=${step.parameters.temperature}`);
      console.log(`     Output: ${step.output.variable} (${step.output.format})\n`);
    });

    // Display variables
    console.log('📊 Variables:');
    Object.entries(poml.variables).forEach(([name, config]) => {
      console.log(`  • ${name}: ${config.type}${config.required ? ' (required)' : ''}`);
      console.log(`    ${config.description}\n`);
    });

    // Display settings
    console.log('⚙️  Settings:');
    console.log(`  • Model: ${poml.settings.model}`);
    console.log(`  • Timeout: ${poml.settings.timeout}s`);
    console.log(`  • Retry Attempts: ${poml.settings.retry_attempts}\n`);

    // Demonstrate prompt rendering
    console.log('🎭 Prompt Rendering Demo:');
    const sampleVariables = {
      user_input: "I need help with my project"
    };
    
    const firstStep = poml.workflow[0];
    const renderedPrompt = parser.renderPrompt(firstStep.prompt, sampleVariables);
    
    console.log('Original prompt:');
    console.log(firstStep.prompt);
    console.log('\nRendered prompt:');
    console.log(renderedPrompt);
    console.log('\n✨ POML demo completed successfully!');

  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

// Run the demo
if (require.main === module) {
  main();
}

module.exports = { main }; 