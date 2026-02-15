// Define the Bookmark type based on the requirements
export type Bookmark = {
  id: string;
  url: string;
  title: string;
  description?: string;
  tags: string[];
  createdAt: string; // ISO 8601 datetime
};