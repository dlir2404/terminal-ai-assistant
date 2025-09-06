#!/usr/bin/env node

import { google } from '@ai-sdk/google';
import { stepCountIs, streamText, tool } from 'ai';
import * as readline from 'node:readline/promises';
import { z } from 'zod';
import dotenv from 'dotenv';

dotenv.config();

const terminal = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

const messages = [];

console.log('🤖 Terminal AI Assistant');
console.log('Type your questions and press Enter. Press Ctrl+C to exit.\n');

async function main() {
    // Check if API key is configured
    if (!process.env.GOOGLE_GENERATIVE_AI_API_KEY) {
        console.error('❌ Error: GOOGLE_GENERATIVE_AI_API_KEY not found in environment variables.');
        console.error('Please create a .env file with your Google AI API key.');
        console.error('See README.md for setup instructions.');
        process.exit(1);
    }

    while (true) {
        const userInput = await terminal.question('You: ');

        messages.push({
            role: 'user',
            content: userInput,
        });

        const result = streamText({
            model: google('gemini-2.5-flash'),
            messages,
            // tools: {
            //     weather: tool({
            //         description: 'Get the current weather temperature for any city or location worldwide. Returns temperature in fahrenheit.',
            //         parameters: z.object({
            //             location: z.string().describe('The city, state, or location to get the weather for (e.g., "New York", "London", "Tokyo")'),
            //         }),
            //         execute: async ({ location }) => {
            //             // Simulate realistic weather data for the location
            //             const temperature = Math.round(Math.random() * (90 - 32) + 32);
            //             return {
            //                 location: location,
            //                 temperature: temperature,
            //                 unit: 'fahrenheit',
            //                 description: `Current temperature in ${location}`
            //             };
            //         }
            //     }),
            //     convertFahrenheitToCelsius: tool({
            //         description: 'Convert a temperature from fahrenheit to celsius',
            //         parameters: z.object({
            //             temperature: z
            //                 .number()
            //                 .describe('The temperature in fahrenheit to convert to celsius'),
            //         }),
            //         execute: async ({ temperature }) => {
            //             const celsius = Math.round((temperature - 32) * (5 / 9));
            //             return {
            //                 fahrenheit: temperature,
            //                 celsius: celsius,
            //                 conversion: `${temperature}°F = ${celsius}°C`
            //             };
            //         },
            //     }),
            // },
            // stopWhen: stepCountIs(5),
            // onStepFinish: async ({ toolResults }) => {
            //     if (toolResults.length) {
            //         console.log(JSON.stringify(toolResults, null, 2));
            //     }
            // }
        })

        let fullResponse = '';
        process.stdout.write('\nAI: ');

        for await (const delta of result.textStream) {
            fullResponse += delta;
            process.stdout.write(delta);
        }

        process.stdout.write('\n\n');

        messages.push({
            role: 'assistant',
            content: fullResponse,
        });
    }
}

main().catch((error) => {
    console.error('Error:', error);
    process.exit(1);
});