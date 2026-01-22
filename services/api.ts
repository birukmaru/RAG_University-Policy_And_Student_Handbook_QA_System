import type { AskRequest, AskResponse } from "../types";
import { API_CONFIG } from "../src/constants";

/**
 * Service to interact with the existing RAG API.
 * In a real production environment, the BASE_URL would be set via environment variables.
 */
export const askQuestion = async (query: string): Promise<AskResponse> => {
  // Check for empty query
  if (!query.trim()) {
    throw new Error("Please enter a question.");
  }

  try {
    const response = await fetch(
      `${API_CONFIG.BASE_URL}${API_CONFIG.ENDPOINT}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ query } as AskRequest),
      },
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("The policy lookup service is currently unavailable.");
      }
      throw new Error(`Server error: ${response.statusText}`);
    }

    const data: AskResponse = await response.json();

    // Check if RAG returned a meaningful answer
    if (
      !data.answer ||
      data.answer.toLowerCase().includes("no information found") ||
      data.answer.trim() === ""
    ) {
      throw new Error(
        "I couldn't find any specific information about that in the current university policy documents.",
      );
    }

    return data;
  } catch (error) {
    console.error("API Error:", error);
    if (error instanceof Error) {
      throw error;
    }
    throw new Error(
      "An unexpected error occurred while connecting to the policy database.",
    );
  }
};

/**
 * Mock implementation for demonstration purposes if the backend isn't running.
 * Useful for frontend testing/deployment previews.
 */
export const mockAskQuestion = async (query: string): Promise<AskResponse> => {
  await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate latency

  if (query.toLowerCase().includes("integrity")) {
    return {
      answer:
        "Academic integrity is a core value of the University. Students are expected to maintain the highest standards of honesty. Any form of cheating, plagiarism, or fabrication is strictly prohibited and subject to disciplinary action ranging from failing grades to expulsion.",
      sources: [
        {
          document: "Student Code of Conduct 2024 - Section 4.2",
          excerpt:
            "Academic misconduct includes but is not limited to: plagiarism, collusion, and falsification of data.",
        },
        {
          document: "University Statutes - Article IX",
          excerpt:
            "The Dean of Students holds primary jurisdiction over all matters of academic dishonesty reported by faculty.",
        },
      ],
    };
  }

  throw new Error(
    "I couldn't find any specific information about that in the current university policy documents.",
  );
};
