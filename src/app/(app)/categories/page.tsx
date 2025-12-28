'use client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { categories as initialCategories } from '@/lib/data';
import * as Lucide from 'lucide-react';
import { PlusCircle, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { Category } from '@/lib/types';
import { toast } from '@/hooks/use-toast';

export default function CategoriesPage() {
  const [categories, setCategories] = useState<Category[]>(initialCategories);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [newCategoryColor, setNewCategoryColor] = useState('#d50000');

  const handleAddCategory = () => {
    if (!newCategoryName) {
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Category name is required.',
        });
        return;
    }
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name: newCategoryName,
      color: newCategoryColor,
      icon: 'Shapes', // Default icon
    };
    setCategories(prev => [...prev, newCategory]);
    setNewCategoryName('');
    setNewCategoryColor('#d50000');
    toast({
        title: 'Success',
        description: `Category "${newCategory.name}" has been added.`,
    });
  };

  const handleDeleteCategory = (id: string) => {
    setCategories(prev => prev.filter(cat => cat.id !== id));
    toast({
        title: 'Success',
        description: 'Category has been deleted.',
      });
  };

  return (
    <div className="flex flex-col gap-6">
        <div className="flex justify-between items-center">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">Categories</h1>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
                <Card>
                    <CardHeader>
                        <CardTitle>Your Categories</CardTitle>
                        <CardDescription>Manage your expense categories.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Name</TableHead>
                                    <TableHead>Icon</TableHead>
                                    <TableHead>Color</TableHead>
                                    <TableHead className="text-right">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {categories.map(category => {
                                    const Icon = category.icon ? Lucide[category.icon] as Lucide.LucideIcon: Lucide.Landmark;
                                    return (
                                        <TableRow key={category.id}>
                                            <TableCell className="font-medium">{category.name}</TableCell>
                                            <TableCell>
                                                <Icon className="h-5 w-5" style={{ color: category.color }} />
                                            </TableCell>
                                            <TableCell>
                                                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: category.color }}></div>
                                            </TableCell>
                                            <TableCell className="text-right">
                                                <Button variant="ghost" size="icon" onClick={() => handleDeleteCategory(category.id)}>
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            </TableCell>
                                        </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            </div>
            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>Add New Category</CardTitle>
                        <CardDescription>Create a new category for your expenses.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="name">Category Name</Label>
                            <Input 
                                id="name" 
                                placeholder="e.g., Shopping" 
                                value={newCategoryName}
                                onChange={(e) => setNewCategoryName(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="color">Color</Label>
                            <Input 
                                id="color" 
                                type="color" 
                                value={newCategoryColor}
                                onChange={(e) => setNewCategoryColor(e.target.value)}
                                className="p-1 h-10"
                            />
                        </div>
                        <Button className="w-full" onClick={handleAddCategory}>
                            <PlusCircle className="mr-2 h-4 w-4" />
                            Add Category
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    </div>
  );
}
