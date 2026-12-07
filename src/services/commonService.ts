type SubscribeResult = { message?: string; error?: string };

export const newsletterService = async (
   email: FormDataEntryValue | null
): Promise<{ response: Response; result: SubscribeResult }> => {
   const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
   });

   const data = await response.json();

   return {
      response,
      result: data as SubscribeResult,
   };
};

