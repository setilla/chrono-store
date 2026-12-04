type SubscribeResult = { message?: string; error?: string };

export const newsletterService = {
   async subscribe(email: FormDataEntryValue | null): Promise<{ response: Response; result: SubscribeResult }> {
      const response = await fetch('/api/subscribe', {
         method: 'POST',
         headers: { 'Content-Type': 'application/json' },
         body: JSON.stringify({ email }),
      });
      return { response, result: (await response.json()) as SubscribeResult };
   },
};
