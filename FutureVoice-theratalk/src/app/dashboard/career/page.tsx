
"use client";

import React, { useState } from 'react';
import { analyzeResume, type AnalyzeResumeOutput } from '@/ai/flows/resume-analyzer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Loader2, UploadCloud, Briefcase, Lightbulb, Award, BarChart3 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

export default function CareerPage() {
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalyzeResumeOutput | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      if (selectedFile.size > 5 * 1024 * 1024) { // 5MB limit
        toast({
          title: "File too large",
          description: "Please upload a resume smaller than 5MB.",
          variant: "destructive",
        });
        setFile(null);
        setFileName(null);
        event.target.value = ""; // Reset file input
        return;
      }
      // Allow PDF, DOCX, TXT
      const allowedTypes = ["application/pdf", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"];
      if (!allowedTypes.includes(selectedFile.type)) {
        toast({
          title: "Invalid file type",
          description: "Please upload a PDF, DOCX, or TXT file.",
          variant: "destructive",
        });
        setFile(null);
        setFileName(null);
        event.target.value = ""; // Reset file input
        return;
      }
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setAnalysisResult(null); // Clear previous results
    }
  };

  const handleSubmit = async () => {
    if (!file) {
      toast({ title: 'No file selected', description: 'Please upload your resume.', variant: 'destructive' });
      return;
    }

    setIsLoading(true);
    setAnalysisResult(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const base64data = reader.result as string;
        try {
          const result = await analyzeResume({ resumeDataUri: base64data });
          setAnalysisResult(result);
          toast({ title: 'Analysis Complete', description: 'Your resume has been analyzed.' });
        } catch (aiError) {
          console.error('AI analysis error:', aiError);
          toast({ title: 'Analysis Failed', description: 'Could not analyze the resume. Please try again.', variant: 'destructive' });
        } finally {
          setIsLoading(false);
        }
      };
      reader.onerror = () => {
        console.error('File reading error');
        toast({ title: 'File Error', description: 'Could not read the resume file.', variant: 'destructive' });
        setIsLoading(false);
      };
    } catch (error) {
      console.error('Error submitting resume:', error);
      toast({ title: 'Submission Error', description: 'An unexpected error occurred.', variant: 'destructive' });
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto py-8 px-4 md:px-0">
      <Card className="mb-8 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center text-2xl font-bold">
            <Briefcase className="mr-3 h-7 w-7 text-primary" />
            Resume-Based Career Pathing
          </CardTitle>
          <CardDescription>
            Upload your resume to receive AI-powered career guidance, skills analysis, and a resume score.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="resume-upload" className="text-base">Upload Your Resume</Label>
            <div className="flex items-center space-x-2">
              <Input id="resume-upload" type="file" onChange={handleFileChange} className="flex-grow" accept=".pdf,.docx,.txt"/>
            </div>
            {fileName && <p className="text-sm text-muted-foreground">Selected file: {fileName}</p>}
          </div>
           <Button onClick={handleSubmit} disabled={isLoading || !file} className="w-full sm:w-auto">
            {isLoading ? (
              <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            ) : (
              <UploadCloud className="mr-2 h-5 w-5" />
            )}
            Analyze Resume
          </Button>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-card p-8 text-center shadow-sm">
            <Loader2 className="h-12 w-12 animate-spin text-primary mb-4" />
            <p className="text-lg font-medium text-foreground">Analyzing your resume...</p>
            <p className="text-sm text-muted-foreground">This may take a few moments.</p>
        </div>
      )}

      {analysisResult && (
        <div className="space-y-8">
          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Award className="mr-2 h-6 w-6 text-primary" />
                Resume Score
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-4xl font-bold text-primary">{analysisResult.resumeScore?.toFixed(0) || 'N/A'} / 100</p>
              <Progress value={analysisResult.resumeScore || 0} className="w-full h-3" />
              <p className="text-sm text-muted-foreground">
                This score reflects the AI&apos;s assessment of your resume&apos;s clarity, structure, and content.
              </p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <Lightbulb className="mr-2 h-6 w-6 text-primary" />
                Skills & Experience Analysis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground whitespace-pre-wrap">{analysisResult.skillsAnalysis}</p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center text-xl">
                <BarChart3 className="mr-2 h-6 w-6 text-primary" />
                Personalized Career Suggestions
              </CardTitle>
            </CardHeader>
            <CardContent>
              {analysisResult.careerSuggestions && analysisResult.careerSuggestions.length > 0 ? (
                <ul className="list-disc space-y-2 pl-5 text-foreground">
                  {analysisResult.careerSuggestions.map((suggestion, index) => (
                    <li key={index}>{suggestion}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No specific career suggestions available based on this resume.</p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
