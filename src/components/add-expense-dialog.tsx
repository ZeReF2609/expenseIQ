'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { categories, type ExpenseTag } from '@/lib/data';
import { CalendarIcon, Loader2, Plus, ScanLine } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { ReactNode, useState } from 'react';
import { toast } from '@/hooks/use-toast';
import { extractReceiptData } from '@/ai/flows/automated-receipt-data-extraction';
import { predictExpenseCategory } from '@/ai/flows/predictive-expense-categorization';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';

const expenseSchema = z.object({
  description: z.string().min(1, { message: 'Description is required.' }),
  amount: z.coerce.number().min(0.01, { message: 'Amount must be positive.' }),
  date: z.date(),
  categoryId: z.string().min(1, { message: 'Category is required.' }),
  paymentMethod: z.enum([
    'Cash',
    'Debit Card',
    'Credit Card',
    'Digital Wallet',
  ]),
  tag: z.enum(['Personal', 'Reimbursable']).optional(),
  tax: z.coerce.number().optional(),
  ruc: z.string().optional(),
});

type ExpenseFormValues = z.infer<typeof expenseSchema>;

export function AddExpenseDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const form = useForm<ExpenseFormValues>({
    resolver: zodResolver(expenseSchema),
    defaultValues: {
      description: '',
      amount: 0,
      date: new Date(),
      categoryId: '',
      paymentMethod: 'Credit Card',
      tag: 'Personal',
      tax: 0,
      ruc: '',
    },
  });

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsScanning(true);
    toast({
      title: 'Scanning Receipt...',
      description: 'Please wait while we extract the details.',
    });

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = async () => {
        const receiptDataUri = reader.result as string;

        // Extract data using OCR
        const extractedData = await extractReceiptData({ receiptDataUri });
        
        const description = `${extractedData.businessName}`;
        
        form.setValue('description', description);
        form.setValue('amount', extractedData.total);
        form.setValue('tax', extractedData.tax);
        form.setValue('ruc', extractedData.ruc);
        form.setValue('date', new Date(extractedData.date));

        toast({
          title: 'Receipt Scanned',
          description: 'Expense details have been filled in.',
        });
        
        // Predict category based on description
        const { category } = await predictExpenseCategory({ description });
        const matchedCategory = categories.find(c => c.name.toLowerCase() === category.toLowerCase());
        if (matchedCategory) {
            form.setValue('categoryId', matchedCategory.id);
            toast({
                title: 'Category Predicted',
                description: `We've set the category to ${matchedCategory.name}.`,
              });
        }


      };
    } catch (error) {
      console.error('Error scanning receipt:', error);
      toast({
        variant: 'destructive',
        title: 'Scan Failed',
        description: 'Could not extract details from the receipt.',
      });
    } finally {
      setIsScanning(false);
    }
  };

  const onSubmit = (data: ExpenseFormValues) => {
    console.log('Expense data:', data);
    toast({
      title: 'Expense Added',
      description: 'Your expense has been successfully recorded.',
    });
    setOpen(false);
    form.reset();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Add Expense</DialogTitle>
          <DialogDescription>
            Enter the details of your expense. You can also scan a receipt.
          </DialogDescription>
        </DialogHeader>

        <div className="relative">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => document.getElementById('receipt-upload')?.click()}
            disabled={isScanning}
          >
            {isScanning ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Scanning...
              </>
            ) : (
              <>
                <ScanLine className="mr-2 h-4 w-4" />
                Scan Receipt/Invoice
              </>
            )}
          </Button>
          <Input
            id="receipt-upload"
            type="file"
            className="hidden"
            onChange={handleFileChange}
            accept="image/*"
          />
        </div>
        <div className="relative text-center my-2">
          <span className="px-2 bg-background text-muted-foreground text-sm">
            OR
          </span>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Lunch at a cafe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-3 gap-4">
              <FormField
                control={form.control}
                name="amount"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Amount</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="tax"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Tax (IGV)</FormLabel>
                    <FormControl>
                      <Input type="number" placeholder="0.00" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={form.control}
                name="date"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Date</FormLabel>
                    <Popover>
                      <PopoverTrigger asChild>
                        <FormControl>
                          <Button
                            variant={'outline'}
                            className={cn(
                              'w-full pl-3 text-left font-normal',
                              !field.value && 'text-muted-foreground'
                            )}
                          >
                            {field.value ? (
                              format(field.value, 'PPP')
                            ) : (
                              <span>Pick a date</span>
                            )}
                            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                          </Button>
                        </FormControl>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={field.value}
                          onSelect={field.onChange}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="categoryId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat.id} value={cat.id}>
                            {cat.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="paymentMethod"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Payment Method</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a method" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Credit Card">Credit Card</SelectItem>
                        <SelectItem value="Debit Card">Debit Card</SelectItem>
                        <SelectItem value="Cash">Cash</SelectItem>
                        <SelectItem value="Digital Wallet">Digital Wallet</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <FormField
                  control={form.control}
                  name="ruc"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>RUC</FormLabel>
                      <FormControl>
                        <Input placeholder="RUC from receipt" {...field} disabled />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              <FormField
                control={form.control}
                name="tag"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel>Tag</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex items-center space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Personal" />
                          </FormControl>
                          <FormLabel className="font-normal">Personal</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="Reimbursable" />
                          </FormControl>
                          <FormLabel className="font-normal">Reimbursable</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button type="submit" className="w-full">
                <Plus className="mr-2 h-4 w-4" />
                Add Expense
            </Button>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
