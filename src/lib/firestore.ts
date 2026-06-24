import {
  collection,
  addDoc,
  query,
  where,
  orderBy,
  getDocs,
  doc,
  getDoc,
  updateDoc,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";
import { getFirebaseDb } from "./firebase";

export type PlanRecord = {
  id?: string;
  userId: string;
  task: string;
  deadline: string;
  dailyHours: string;
  blocker: string;
  planMarkdown: string;
  status: "active" | "completed" | "replanned";
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
};

export async function savePlan(
  plan: Omit<PlanRecord, "id" | "createdAt" | "updatedAt">
): Promise<string> {
  const ref = await addDoc(collection(getFirebaseDb(), "plans"), {
    ...plan,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
}

export async function getUserPlans(userId: string): Promise<PlanRecord[]> {
  const q = query(
    collection(getFirebaseDb(), "plans"),
    where("userId", "==", userId)
  );
  const snapshot = await getDocs(q);
  const plans = snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  })) as PlanRecord[];

  return plans.sort((a, b) => {
    const aTime = a.createdAt?.toMillis?.() ?? 0;
    const bTime = b.createdAt?.toMillis?.() ?? 0;
    return bTime - aTime;
  });
}

export async function getPlan(planId: string): Promise<PlanRecord | null> {
  const snap = await getDoc(doc(getFirebaseDb(), "plans", planId));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() } as PlanRecord;
}

export async function updatePlanMarkdown(
  planId: string,
  planMarkdown: string,
  status: PlanRecord["status"] = "replanned"
): Promise<void> {
  await updateDoc(doc(getFirebaseDb(), "plans", planId), {
    planMarkdown,
    status,
    updatedAt: serverTimestamp(),
  });
}

export async function updatePlanInDb(
  planId: string,
  data: {
    planMarkdown: string;
    blocker?: string;
    status?: PlanRecord["status"];
  }
): Promise<void> {
  await updateDoc(doc(getFirebaseDb(), "plans", planId), {
    planMarkdown: data.planMarkdown,
    status: data.status ?? "replanned",
    updatedAt: serverTimestamp(),
    ...(data.blocker !== undefined ? { blocker: data.blocker } : {}),
  });
}

export type ChatMessage = {
  role: "user" | "assistant";
  content: string;
  createdAt?: Timestamp;
};

export async function saveChatMessage(
  planId: string,
  userId: string,
  message: ChatMessage
): Promise<void> {
  await addDoc(collection(getFirebaseDb(), "plans", planId, "messages"), {
    ...message,
    userId,
    createdAt: serverTimestamp(),
  });
}

export async function getChatMessages(
  planId: string
): Promise<(ChatMessage & { id: string })[]> {
  const q = query(
    collection(getFirebaseDb(), "plans", planId, "messages"),
    orderBy("createdAt", "asc")
  );
  const snapshot = await getDocs(q);
  return snapshot.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  })) as (ChatMessage & { id: string })[];
}
