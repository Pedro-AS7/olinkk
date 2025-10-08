import FirestoreService from "./FirestoreService";
import FirestoreRepository from "../repository/FirestoreRepository";

export const firestoreService = new FirestoreService(new FirestoreRepository)
