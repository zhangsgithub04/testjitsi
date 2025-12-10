import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';
import * as cheerio from 'cheerio';

export async function POST(request: NextRequest) {
  try {
    const { url, prompt } = await request.json();

    if (!url) {
      return NextResponse.json(
        { error: 'URL is required' },
        { status: 400 }
      );
    }

    // Check for API key
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: 'GEMINI_API_KEY is not configured' },
        { status: 500 }
      );
    }

    // Fetch the webpage content
    const response = await fetch(url);
    const html = await response.text();

    // Parse HTML and extract text content
    const $ = cheerio.load(html);
    
    // Remove script and style elements
    $('script, style, nav, header, footer, aside').remove();
    
    // Get the main content
    const pageText = $('body').text().trim().replace(/\s+/g, ' ');

    // Initialize Gemini
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' });

    // Create the extraction prompt
    const extractionPrompt = `${prompt || 'Extract the news body'}

URL: ${url}

Page Content:
${pageText.substring(0, 50000)} // Limit content to avoid token limits

Please extract and format the news article body in a clean, readable format. Include:
- Article title
- Author (if available)
- Publication date (if available)
- Main article content

Format the response in markdown.`;

    // Generate content using Gemini
    const result = await model.generateContent(extractionPrompt);
    const extractedContent = result.response.text();

    return NextResponse.json({
      success: true,
      url,
      extractedContent,
      rawTextLength: pageText.length,
    });

  } catch (error) {
    console.error('Error extracting content:', error);
    return NextResponse.json(
      { 
        error: 'Failed to extract content',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}
