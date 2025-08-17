const POMLParser = require('./poml-parser');
const path = require('path');

function testParser() {
  console.log('🧪 Testing POML Parser...\n');
  
  const parser = new POMLParser();
  
  try {
    // Test 1: Parse example.poml
    console.log('📖 Test 1: Parsing example.poml');
    const examplePoml = parser.parseFile(path.join(__dirname, 'example.poml'));
    console.log('✅ example.poml parsed successfully');
    console.log(`   - Workflow: ${examplePoml.name}`);
    console.log(`   - Steps: ${examplePoml.workflow.length}\n`);
    
    // Test 2: Parse test.poml
    console.log('📖 Test 2: Parsing test.poml');
    const testPoml = parser.parseFile(path.join(__dirname, 'test.poml'));
    console.log('✅ test.poml parsed successfully');
    console.log(`   - Workflow: ${testPoml.name}`);
    console.log(`   - Steps: ${testPoml.workflow.length}\n`);
    
    // Test 3: Test prompt rendering
    console.log('🎭 Test 3: Prompt rendering');
    const rendered = parser.renderPrompt(testPoml.workflow[0].prompt, {
      test_variable: "successful test value"
    });
    console.log('✅ Prompt rendered successfully');
    console.log(`   - Original: ${testPoml.workflow[0].prompt}`);
    console.log(`   - Rendered: ${rendered}\n`);
    
    // Test 4: Test validation
    console.log('🔍 Test 4: POML validation');
    parser.validatePOML(testPoml);
    console.log('✅ POML validation passed\n');
    
    console.log('🎉 All tests passed successfully!');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  testParser();
}

module.exports = { testParser }; 