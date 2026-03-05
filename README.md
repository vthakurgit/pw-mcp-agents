# Playwright Test Agent Examples

This project exercises the Playwright Test Agents and covers the capabilities of the following agents:

    🎭 planner explores the app and produces a Markdown test plan
    🎭 generator transforms the Markdown plan into the Playwright Test files
    🎭 healer executes the test suite and automatically repairs failing tests

## Install Playwright:

This step is optional, if you starting fresh.

1. Initialize a Node.js project (if not already done):

```
npm init -y
```

2. Install Playwright as a development dependency:

```
npx playwright install chromium
```

## Install Playwright Agents For VS Code

Run the following command from the VS Code terminal:

```
npx playwright init-agents --loop=vscode
```

Make sure agents gets installed and displayed under .github folder and under agents section:
![Agents Example](resources/AgentInstalled.png)

Official [Link](https://playwright.dev/docs/test-agents)

### Agents Usage

1. The Test Planner agent will generate an output test plan under the /specs folder as <testPlanName>.md file.

Prompt used:

```
Generate the test plan to automate login page of "https://opensource-demo.orangehrmlive.com" website and save tests in specs folder.
```

2. The generator agent will generate the playwright test under /tests folder.

Prompt used:

```
Now generate playwright tests and store them in tests folder for following 2 scenarios: Scenario 1: Login - Happy Path (valid credentials) & Scenario 2: Login - Invalid Password
```

### Run Playwright tests:

```
npx playwright test -g "login" --headed
```

3. Noticed failures during 1st run, so use Healer agent to fix errors, mostly due to unstable locators, and make use of explicit visibility checks.

When the test fails, the healer agent:

    - Replays the failing steps, inspects the current UI to locate equivalent elements or flows Suggests a patch (e.g., locator update, wait adjustment, data fix)
    - Re-runs the test until it passes
