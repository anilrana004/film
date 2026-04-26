import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Enquiry {
    id: bigint;
    service: string;
    projectDate: string;
    projectDescription: string;
    name: string;
    createdAt: bigint;
    email: string;
    phone: string;
    budget: string;
}
export interface backendInterface {
    getEnquiries(): Promise<Array<Enquiry>>;
    getEnquiryCount(): Promise<bigint>;
    submitEnquiry(name: string, email: string, phone: string, service: string, projectDate: string, budget: string, description: string): Promise<bigint>;
}
