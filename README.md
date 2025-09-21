# AI Task Planning Agent

An AI-powered agent that understands your goals, breaks them down into actionable steps, enriches them with real-time data, and presents them in a clear, day-by-day plan.

## How It Works

This application uses Google's Gemini AI model with Google Search grounding to generate dynamic travel and task plans. The process is as follows:

1.  **User Input**: The user enters a high-level goal into the web interface (e.g., "Plan a 5-day trip to Kyoto").
2.  **API Request**: The React frontend sends this goal to the Gemini API.
3.  **AI Processing**: The Gemini model, enhanced with Google Search capabilities, analyzes the request. It searches the web for real-time information like popular attractions, weather patterns, and local favorites relevant to the user's goal.
4.  **Structured Output**: The AI synthesizes the gathered information and structures it into a detailed JSON object according to a predefined schema.
5.  **Display**: The frontend receives the JSON data, parses it, and dynamically renders a comprehensive and easy-to-read plan for the user.

### Diagram

```
[User Goal] ---> [React UI] ---> [Gemini API + Google Search] ---> [JSON Plan] ---> [React UI] ---> [Formatted Plan Display]
```

## Setup and Running Locally

This project is built with static HTML, CSS (Tailwind via CDN), and TypeScript/React (via ES modules CDN) and does not require a complex build process.

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/ai-task-planning-agent.git
    cd ai-task-planning-agent
    ```

2.  **API Key:** This project requires a Google Gemini API key. The application is configured to read the key from an environment variable named `API_KEY`. For local development, you would typically use a tool like `dotenv` or set it in your shell, but given the platform's environment, ensure this variable is available. For deployment, this will be set in your hosting provider's settings.

3.  **Run with a local server:** Since the project uses ES modules, you need to serve the files from a local web server. You cannot just open `index.html` in your browser.
    *   **Using Python:**
        ```bash
        # If you have Python 3
        python -m http.server
        ```
    *   **Using Node.js (with the `serve` package):**
        ```bash
        # Install serve globally if you haven't already
        npm install -g serve
        # Run the server
        serve .
        ```

## Examples

### Example 1: Cultural Trip to Jaipur

**Goal:** `Plan a 3-day trip to Jaipur with cultural highlights and good food.`

**Generated Plan:**

*   **Title**: The Pink City's Royal Heritage
*   **Location**: Jaipur, India
*   **Duration**: 3 Days
*   **Summary**: Embark on a three-day journey through the vibrant heart of Rajasthan. This itinerary balances iconic historical forts and palaces with immersive cultural experiences and the rich flavors of local Jaipuri cuisine, offering a deep dive into the city's royal past and bustling present.

*   **Day 1: Majestic Forts and Amber's Light**
    *   **Weather**: Sunny with a high of 35°C. Light breeze in the evening.
    *   **Activities**:
        *   **9:00 AM**: Explore Amber Fort (Amer Fort). *Details: Take an elephant ride up to the entrance for a memorable experience and hire a guide to explain the rich history of the Sheesh Mahal (Mirror Palace).*
        *   **1:00 PM**: Lunch at 1135 AD. *Details: A royal dining experience located within Amber Fort, offering authentic Rajasthani cuisine.*
        *   **3:00 PM**: Visit Jaigarh Fort. *Details: Connected to Amber Fort, it offers panoramic views and houses the world's largest cannon on wheels.*
        *   **7:00 PM**: Light and Sound Show at Amber Fort. *Details: A spectacular show that brings the history of the fort to life.*

*   **Day 2: City Palaces and Local Bazaars**
    *   **Weather**: Clear skies, warm, around 34°C.
    *   **Activities**:
        *   **10:00 AM**: Discover the City Palace. *Details: A sprawling complex of courtyards, gardens, and buildings. Don't miss the Pritam Niwas Chowk with its four ornate gates.*
        *   **1:30 PM**: Traditional Rajasthani Thali at LMB. *Details: Located in Johari Bazaar, Laxmi Mishtan Bhandar is famous for its vegetarian thali and local sweets.*
        *   **3:00 PM**: Hawa Mahal Photo Stop. *Details: Admire the iconic "Palace of Winds" from the outside for the perfect photograph.*
        *   **4:00 PM**: Shopping at Johari and Bapu Bazaars. *Details: Hunt for traditional textiles, jewelry (juttis), and souvenirs.*

*   **Day 3: Art, Astronomy, and Departure**
    *   **Weather**: Mostly sunny, 36°C.
    *   **Activities**:
        *   **10:00 AM**: Jantar Mantar Observatory. *Details: Explore the collection of nineteen architectural astronomical instruments, a UNESCO World Heritage site.*
        *   **12:00 PM**: Visit Albert Hall Museum. *Details: Rajasthan's oldest museum, with a rich collection of artifacts including paintings, carpets, and metal sculptures.*
        *   **2:00 PM**: Farewell Lunch at Masala Chowk. *Details: An open-air food court offering a wide variety of Jaipur's famous street food in one place.*

### Example 2: Weekend in the Swiss Alps

**Goal:** `Create a weekend itinerary for a relaxing getaway in the Swiss Alps.`

**Generated Plan:**

*   **Title**: Alpine Serenity in Grindelwald
*   **Location**: Grindelwald, Switzerland
*   **Duration**: 2 Days (Weekend)
*   **Summary**: Escape to the breathtaking beauty of the Swiss Alps with this two-day itinerary in the charming village of Grindelwald. This plan is designed for relaxation, offering a perfect blend of spectacular mountain views, gentle hikes, and cozy Swiss culinary experiences.

*   **Day 1: First Views and Mountain Air**
    *   **Weather**: Cool and crisp, with sunny intervals. High of 15°C.
    *   **Activities**:
        *   **Afternoon**: Arrive and Check-in. *Details: Settle into your chalet or hotel and take a moment to breathe in the fresh mountain air.*
        *   **3:00 PM**: Grindelwald-First Cable Car. *Details: Take the scenic gondola ride up to First. Walk the thrilling First Cliff Walk by Tissot for stunning panoramic views.*
        *   **5:00 PM**: Gentle Hike to Bachalpsee Lake. *Details: An easy and rewarding 1-hour hike from First to the "Blue Jewel of the Alps." The reflection of the mountains in the lake is unforgettable.*
        *   **7:30 PM**: Cheese Fondue Dinner. *Details: Enjoy a classic Swiss dinner at Restaurant Belvedere, known for its traditional ambiance and excellent fondue.*

*   **Day 2: Village Charm and Departure**
    *   **Weather**: Mostly sunny, perfect for a morning stroll. High of 16°C.
    *   **Activities**:
        *   **9:30 AM**: Stroll through Grindelwald Village. *Details: Explore the main street, browse the local shops for Swiss watches and chocolates, and enjoy the views of the Eiger north face.*
        *   **11:00 AM**: Gletscherschlucht (Glacier Canyon). *Details: Visit the impressive glacier canyon and walk along its pathways and tunnels. The roaring water is a powerful display of nature.*
        *   **1:00 PM**: Lunch with a View. *Details: Have a final Swiss meal at C und M Cafe Bar Restaurant, which has a terrace with beautiful mountain vistas.*
        *   **Afternoon**: Depart. *Details: Leave Grindelwald feeling refreshed and rejuvenated.*

## Project Author

This application was designed, architected, and built by **Ansh Vashistha**.
I have used google gemini for some searching and debugging some errors. 