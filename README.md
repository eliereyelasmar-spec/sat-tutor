# SAT AI Tutor

An intelligent web-based SAT tutor powered by Claude AI to help students ace their SAT test. Features practice questions, concept explanations, personalized study plans, and progress tracking.

## Features

- **Practice Questions**: Generate SAT-style questions for Math, Reading, and Writing sections with detailed explanations
- **Concept Explanations**: Get help understanding any SAT concept or test-taking strategy
- **5-Day Study Plan**: Personalized study plans based on strengths and weaknesses
- **Progress Tracking**: Track performance by section and identify weak areas
- **Offline Storage**: All progress is saved locally in your browser

## Setup Instructions

### 1. Get an Anthropic API Key

1. Go to [https://console.anthropic.com/](https://console.anthropic.com/)
2. Sign up or log in
3. Navigate to API Keys section
4. Create a new API key
5. Copy the key (starts with `sk-ant-`)

### 2. Open the Application

Simply open `index.html` in a modern web browser:

```bash
cd sat-tutor
# On Linux/Mac:
open index.html
# Or just double-click the file
```

### 3. Configure Your API Key

1. When you first open the app, you'll see a setup modal
2. Paste your Anthropic API key
3. Click "Save & Start"
4. Your key is stored securely in your browser's local storage

## How to Use

### Practice Questions

1. Click on "Practice Questions" tab
2. Select the section (Math, Reading, or Writing)
3. Choose difficulty level
4. Select number of questions
5. Click "Generate Questions"
6. Answer the questions by clicking on your choice
7. Click "Submit Answer" to see if you're correct and view the explanation

### Concept Explanations

1. Click on "Concept Help" tab
2. Select the section or choose "Test Strategy"
3. Type your question (e.g., "How do I solve quadratic equations?" or "What's the best way to approach reading passages?")
4. Click "Get Explanation"
5. Read the detailed explanation with examples and tips

### Study Plan

1. Click on "Study Plan" tab
2. Check your current strengths
3. Check areas needing improvement
4. Select daily study time available
5. Click "Generate My Study Plan"
6. Follow the detailed 5-day plan with specific activities for each day

### Progress Tracking

1. Click on "My Progress" tab
2. View your overall statistics
3. See performance breakdown by section
4. Identify weak areas to focus on
5. Use "Reset Progress" if you want to start fresh

## Tips for Your Brother

### 5 Days Before the Test

**Days 1-2: Focus on weak areas**
- Generate practice questions for sections where you struggle
- Ask for concept explanations on topics you don't understand
- Review the personalized study plan

**Days 3-4: Mixed practice**
- Do mixed difficulty questions
- Focus on test-taking strategies
- Time yourself to build stamina

**Day 5: Light review and rest**
- Review key concepts
- Do a few easy questions to build confidence
- Get good sleep!

### During Study Sessions

- Take breaks every 45-60 minutes
- Read the explanations carefully, even for questions you got right
- Track your progress to see improvement
- Focus on understanding WHY answers are correct

### Test Day Tips

- Eat a good breakfast
- Arrive early
- Stay calm and trust your preparation
- Skip difficult questions and come back to them
- Read questions carefully

## Technical Details

- **Frontend**: Pure HTML, CSS, JavaScript (no build tools required)
- **AI Model**: Claude 3.5 Sonnet (via Anthropic API)
- **Storage**: Browser localStorage for API key and progress
- **No Backend**: Runs entirely in the browser

## Cost Information

The application uses the Anthropic API, which has usage costs:
- Claude 3.5 Sonnet: ~$3 per million input tokens, ~$15 per million output tokens
- Typical usage: Each practice question set or explanation costs $0.01-0.05
- Estimated cost for full 5-day prep: $5-15 depending on usage

## Privacy & Security

- Your API key is stored only in your browser's local storage
- No data is sent to any server except Anthropic's API
- All progress tracking is local to your browser
- No personal information is collected

## Troubleshooting

**API Key Issues**
- Make sure your key starts with `sk-ant-`
- Check that your Anthropic account has credits
- Try refreshing the page and re-entering the key

**Questions Not Generating**
- Check your internet connection
- Verify your API key is valid
- Look at browser console for error messages (F12)

**Progress Not Saving**
- Make sure browser localStorage is enabled
- Don't use private/incognito mode
- Clear browser cache and try again

## Browser Compatibility

Works best on modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Support

For issues or questions:
1. Check the browser console for errors (F12)
2. Verify API key is correct
3. Try in a different browser
4. Clear browser cache and local storage

## Good Luck!

This tutor is designed to help your brother succeed on the SAT. Consistent practice and understanding concepts are key. The AI tutor is here to provide personalized help whenever needed.

Remember: The SAT is learnable. With the right preparation and mindset, anyone can improve their score significantly!
