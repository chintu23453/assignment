'use server';

import { revalidatePath } from 'next/cache';
import { addContact as dbAddContact, deleteContact as dbDeleteContact } from '@/lib/db';
import { contactSchema } from '@/lib/schema';

type FormState = {
  message: string | null;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
  } | null;
} | null;

export async function addContact(prevState: FormState, formData: FormData): Promise<FormState> {
  const validatedFields = contactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Invalid data provided. Please check the fields.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  try {
    await dbAddContact(validatedFields.data);
    revalidatePath('/');
    return { message: `Added contact ${validatedFields.data.name}.`, errors: null };
  } catch (error) {
    return { message: 'An unexpected error occurred. Failed to add contact.', errors: null };
  }
}

export async function deleteContact(id: string): Promise<{ message: string; success: boolean }> {
    if (!id) {
        return { message: 'Invalid ID provided.', success: false };
    }

    try {
        await dbDeleteContact(id);
        revalidatePath('/');
        return { message: `Successfully deleted contact.`, success: true };
    } catch (e) {
        const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
        return { message: `Failed to delete contact: ${errorMessage}`, success: false };
    }
}
