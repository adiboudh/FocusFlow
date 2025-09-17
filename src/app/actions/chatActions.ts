// src/app/actions/chatActions.ts
'use server';

import { 
    createChatGroup as createGroupInDb, 
    verifyChatGroupPassword as verifyPasswordInDb 
} from '@/lib/firebase/firestore';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { z } from 'zod';
import { auth } from '@/lib/firebase/auth'; // Import auth

const CreateGroupSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters").max(50, "Title cannot exceed 50 characters"),
  password: z.string().min(4, "Password must be at least 4 characters").max(50, "Password cannot exceed 50 characters"),
});

export async function createChatGroup(formData: FormData) {
  // Server-side authentication check
  if (!auth.currentUser) {
    return { error: 'You must be logged in to create a group.' };
  }
  
  const validatedFields = CreateGroupSchema.safeParse({
    title: formData.get('title'),
    password: formData.get('password'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const { title, password } = validatedFields.data;
    await createGroupInDb(title, password, auth.currentUser.uid); // Pass creator's UID
    revalidatePath('/chat-groups');
    return { success: true };
  } catch (error) {
    console.error("Error creating chat group:", error);
    return { error: 'Failed to create chat group. Please try again.' };
  }
}

export async function verifyGroupPassword(groupId: string, passwordAttempt: string): Promise<{ success: boolean; error?: string }> {
    try {
        const isValid = await verifyPasswordInDb(groupId, passwordAttempt);
        if (isValid) {
            // Set a cookie to remember that the user has access to this group
            // This is a simple session-based authentication for the chat room
            const cookieName = `group_access_${groupId}`;
            cookies().set(cookieName, 'true', {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 60 * 60 * 24, // 24 hours
                path: `/chat-groups/${groupId}`,
            });
            return { success: true };
        } else {
            return { success: false, error: 'Incorrect password.' };
        }
    } catch (error) {
        console.error("Error verifying password:", error);
        return { success: false, error: 'An error occurred during verification.' };
    }
}
