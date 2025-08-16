# POML - Microsoft Prompt Orchestration Markup Language

This project demonstrates the Microsoft Prompt Orchestration Markup Language (POML), a markup language designed for orchestrating AI prompts and workflows.

## 🚀 What is POML?

POML (Microsoft Prompt Orchestration Markup Language) is a YAML-based markup language that allows you to:

- Define multi-step AI prompt workflows
- Configure prompt parameters and settings
- Manage variables and data flow between steps
- Orchestrate complex AI interactions

## 📁 Project Structure

```
POML/
├── src/
│   ├── example.poml          # Sample POML workflow file
│   ├── poml-parser.js        # POML parser and processor
│   └── index.js              # Main demo application
├── package.json               # Project dependencies and scripts
└── README.md                 # This file
```

## 🛠️ Installation

### Prerequisites

- Node.js 18.0.0 or higher
- npm (comes with Node.js)

### Setup

1. **Install Node.js** (if not already installed):
   ```bash
   # Windows (using winget)
   winget install OpenJS.NodeJS
   
   # Or download from https://nodejs.org/
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

## 🎯 Usage

### Running the Demo

```bash
npm start
```

This will:
- Parse the example POML file
- Display the workflow structure
- Show variable definitions
- Demonstrate prompt rendering

### Development Mode

```bash
npm run dev
```

Runs the application in watch mode for development.

## 📖 POML Syntax

### Basic Structure

```yaml
version: "1.0"
name: "Workflow Name"
description: "Workflow description"

workflow:
  - step: "step_name"
    name: "Step Display Name"
    prompt: "Your prompt text with {{variables}}"
    parameters:
      max_tokens: 150
      temperature: 0.7
    output:
      variable: "output_var_name"
      format: "json"

variables:
  variable_name:
    type: "string"
    required: true
    description: "Variable description"

settings:
  model: "gpt-4"
  timeout: 30
  retry_attempts: 3
```

### Key Components

- **`workflow`**: Array of workflow steps
- **`step`**: Unique identifier for each step
- **`prompt`**: The actual prompt text (supports {{variable}} substitution)
- **`parameters`**: AI model parameters (tokens, temperature, etc.)
- **`output`**: How to store the step's output
- **`variables`**: Input/output variable definitions
- **`settings`**: Global workflow settings

## 🔧 Customization

### Adding New Workflows

1. Create a new `.poml` file in the `src/` directory
2. Follow the POML syntax structure
3. Use the parser to load and process your workflow

### Extending the Parser

The `POMLParser` class provides methods for:
- Parsing POML files and content
- Validating POML structure
- Rendering prompts with variables
- Accessing workflow steps and variables

## 📚 Examples

### Simple Chat Workflow

```yaml
version: "1.0"
name: "Simple Chat"
workflow:
  - step: "chat"
    name: "Chat Response"
    prompt: "User says: {{user_message}}. Please respond helpfully."
    output:
      variable: "response"
      format: "text"
variables:
  user_message:
    type: "string"
    required: true
settings:
  model: "gpt-3.5-turbo"
```

### Multi-Step Analysis

```yaml
version: "1.0"
name: "Document Analysis"
workflow:
  - step: "summarize"
    name: "Summarize Document"
    prompt: "Summarize: {{document_text}}"
    output:
      variable: "summary"
      format: "text"
  - step: "analyze"
    name: "Analyze Summary"
    prompt: "Analyze this summary: {{summary}}"
    output:
      variable: "analysis"
      format: "json"
variables:
  document_text:
    type: "string"
    required: true
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🔗 Resources

- [Microsoft POML Documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/prompt-orchestration-markup-language)
- [POML GitHub Repository](https://github.com/microsoft/POML)
- [Azure OpenAI Service](https://azure.microsoft.com/en-us/products/ai-services/openai-service)

## 🆘 Support

For issues and questions:
- Check the [POML documentation](https://learn.microsoft.com/en-us/azure/ai-services/openai/prompt-orchestration-markup-language)
- Review the example files in this project
- Open an issue in the project repository 