import type { NextApiRequest, NextApiResponse } from 'next';

// Example Campaign type
type Campaign = {
    id: string;
    title: string;
    description: string;
    goal: number;
    createdAt: string;
};

// Mock database (replace with real DB logic)
const campaigns: Campaign[] = [];

export default function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method === 'POST') {
        const { title, description, goal } = req.body;

        if (!title || !description || typeof goal !== 'number') {
            return res.status(400).json({ error: 'Missing or invalid fields' });
        }

        const newCampaign: Campaign = {
            id: Math.random().toString(36).substr(2, 9),
            title,
            description,
            goal,
            createdAt: new Date().toISOString(),
        };

        campaigns.push(newCampaign);

        return res.status(201).json(newCampaign);
    } else {
        res.setHeader('Allow', ['POST']);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
}