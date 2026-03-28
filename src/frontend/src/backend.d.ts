import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface DemoRequest {
    id: string;
    name: string;
    email: string;
    timestamp: Time;
    organization: string;
    phone: string;
}
export type Time = bigint;
export interface backendInterface {
    getAllDemoRequests(): Promise<Array<DemoRequest>>;
    submitContactForm(name: string, email: string, message: string): Promise<string>;
    submitDemoRequest(name: string, email: string, phone: string, organization: string): Promise<string>;
}
