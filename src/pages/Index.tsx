import { useState } from 'react';
import { ChatInterface } from '@/components/ChatInterface';
import { DiseaseCard } from '@/components/DiseaseCard';
import { DiseaseDetails } from '@/components/DiseaseDetails';
import { diseaseDatabase, diseaseCategories, type Disease } from '@/data/diseases';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Activity, Search, Database } from 'lucide-react';

const Index = () => {
  const [selectedDisease, setSelectedDisease] = useState<Disease | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredDiseases = diseaseDatabase.filter((disease) => {
    const matchesSearch = disease.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         disease.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || disease.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="bg-card border-b shadow-soft sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-medical flex items-center justify-center shadow-soft">
              <Activity className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">HealthBot AI</h1>
              <p className="text-sm text-muted-foreground">Your AI-Powered Disease Awareness Assistant</p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="chat" className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-2 mb-8">
            <TabsTrigger value="chat" className="flex items-center gap-2">
              <Activity className="w-4 h-4" />
              AI Chat
            </TabsTrigger>
            <TabsTrigger value="diseases" className="flex items-center gap-2">
              <Database className="w-4 h-4" />
              Disease Database
            </TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="space-y-6">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Ask About Any Health Condition
                </h2>
                <p className="text-muted-foreground">
                  Get instant, accurate information about diseases, symptoms, treatments, and prevention
                </p>
              </div>
              <ChatInterface />
              <div className="mt-6 p-4 bg-medical-light rounded-lg border border-border">
                <p className="text-xs text-center text-muted-foreground">
                  💡 <strong>Disclaimer:</strong> This AI provides educational information only and should not replace 
                  professional medical advice. Always consult healthcare providers for diagnosis and treatment.
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="diseases" className="space-y-6">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-foreground mb-2">
                  Comprehensive Disease Database
                </h2>
                <p className="text-muted-foreground">
                  Browse and learn about various health conditions, symptoms, and treatments
                </p>
              </div>

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input
                    placeholder="Search diseases..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-full sm:w-64">
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {diseaseCategories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Disease Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDiseases.map((disease) => (
                  <DiseaseCard
                    key={disease.id}
                    disease={disease}
                    onClick={() => setSelectedDisease(disease)}
                  />
                ))}
              </div>

              {filteredDiseases.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No diseases found matching your search.</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </main>

      <DiseaseDetails
        disease={selectedDisease}
        open={!!selectedDisease}
        onClose={() => setSelectedDisease(null)}
      />
    </div>
  );
};

export default Index;
