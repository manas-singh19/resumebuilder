
'use client'
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { ThumbsUp } from 'lucide-react';

const predefinedGoals = [
  'Write a professional bio',
  'Create a slogan for my company',
  'Write a welcome email to new customers',
  'Create a recipe for a healthy dinner',
  'Write a short story about a space explorer',
  'Generate a list of questions for a job interview',
  'Write a poem about nature',
  'Create a travel itinerary for a trip to Japan',
];

export default function Component() {
  const [goal, setGoal] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleGoalSelection = (selectedGoal: string) => {
    setGoal(selectedGoal);
  };

  const handleGenerate = async () => {
    if (!goal) return;

    setIsLoading(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setResult(`This is a generated result for the goal: "${goal}"`);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900 p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 dark:text-white mb-4">Generative AI</h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">From content creation to problem-solving, our advanced AI is at your service.</p>
        </div>

        <Card className="w-full bg-white dark:bg-gray-800 shadow-lg rounded-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-gray-800 dark:text-white">What do you want to create?</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {predefinedGoals.map((g) => (
                <Button
                  key={g}
                  variant="outline"
                  className="text-left justify-start h-auto whitespace-normal"
                  onClick={() => handleGoalSelection(g)}
                >
                  {g}
                </Button>
              ))}
            </div>
            <Textarea
              placeholder="Enter your goal here..."
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-md mb-4 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
            />
            <Button onClick={handleGenerate} disabled={isLoading || !goal} className="w-full">
              {isLoading ? 'Generating...' : 'Generate'}
            </Button>
          </CardContent>
        </Card>

        {result && (
          <Card className="w-full bg-white dark:bg-gray-800 shadow-lg rounded-lg mt-8">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-2xl font-semibold text-gray-800 dark:text-white">Result</CardTitle>
              <Button variant="ghost" size="icon">
                <ThumbsUp className="h-5 w-5 text-gray-500 dark:text-gray-400" />
              </Button>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600 dark:text-gray-300">{result}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
