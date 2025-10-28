"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { PlusCircle, Sparkles, Loader2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { transactionData } from "@/lib/data";
import { categories } from "@/lib/types";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn } from "@/lib/utils";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { Calendar } from "./ui/calendar";
import { useState, useEffect } from "react";
import { suggestTransactionCorrections } from "@/ai/flows/suggest-transaction-corrections";
import { useToast } from "@/hooks/use-toast";

const transactionFormSchema = z.object({
  description: z.string().min(2, {
    message: "Description must be at least 2 characters.",
  }),
  amount: z.coerce.number().positive({
    message: "Amount must be a positive number.",
  }),
  category: z.string({ required_error: "Please select a category." }),
  date: z.date({
    required_error: "A date is required.",
  }),
});

type TransactionFormValues = z.infer<typeof transactionFormSchema>;

export function AddTransactionSheet() {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [isAISuggesting, setIsAISuggesting] = useState(false);

  const form = useForm<TransactionFormValues>({
    resolver: zodResolver(transactionFormSchema),
    defaultValues: {
      description: "",
      amount: 0,
    },
  });

  const descriptionValue = form.watch("description");

  useEffect(() => {
    if (descriptionValue && descriptionValue.length > 5) {
      const handler = setTimeout(async () => {
        setIsAISuggesting(true);
        try {
          const result = await suggestTransactionCorrections({
            transactionDescription: descriptionValue,
            historicalTransactions: transactionData,
          });
          if (result.confidenceScore > 0.6) {
            setSuggestion(result.suggestedCorrection);
          } else {
            setSuggestion(null);
          }
        } catch (error) {
          console.error("AI suggestion failed:", error);
          setSuggestion(null);
        } finally {
          setIsAISuggesting(false);
        }
      }, 1000); // 1-second debounce

      return () => {
        clearTimeout(handler);
      };
    } else {
      setSuggestion(null);
    }
  }, [descriptionValue]);

  function onSubmit(data: TransactionFormValues) {
    console.log(data);
    toast({
      title: "Transaction Added",
      description: `Added ${data.description} successfully.`,
    });
    setOpen(false);
    form.reset();
  }

  const applySuggestion = () => {
    if (suggestion) {
      form.setValue("description", suggestion, { shouldValidate: true });
      setSuggestion(null);
    }
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Transaction
        </Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Add Transaction</SheetTitle>
          <SheetDescription>
            Record a new financial transaction. Fill in the details below.
          </SheetDescription>
        </SheetHeader>
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-8 py-4"
          >
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <div className="relative">
                      <Input placeholder="e.g. Coffee with friends" {...field} />
                      {isAISuggesting && (
                        <Loader2 className="animate-spin absolute right-2 top-2.5 h-4 w-4 text-muted-foreground" />
                      )}
                    </div>
                  </FormControl>
                  {suggestion && (
                    <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
                      <Sparkles className="h-4 w-4 text-yellow-500" />
                      <span>Suggestion:</span>
                      <Button variant="link" size="sm" type="button" onClick={applySuggestion} className="p-0 h-auto">
                        {suggestion}
                      </Button>
                    </div>
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />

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
              name="category"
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
                        <SelectItem key={cat} value={cat}>
                          {cat}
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
              name="date"
              render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Transaction Date</FormLabel>
                  <Popover>
                    <PopoverTrigger asChild>
                      <FormControl>
                        <Button
                          variant={"outline"}
                          className={cn(
                            "w-[240px] pl-3 text-left font-normal",
                            !field.value && "text-muted-foreground"
                          )}
                        >
                          {field.value ? (
                            format(field.value, "PPP")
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
                        disabled={(date) =>
                          date > new Date() || date < new Date("1900-01-01")
                        }
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                  <FormMessage />
                </FormItem>
              )}
            />
            <SheetFooter>
              <SheetClose asChild>
                <Button type="button" variant="outline">
                  Cancel
                </Button>
              </SheetClose>
              <Button type="submit">Save Transaction</Button>
            </SheetFooter>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}
