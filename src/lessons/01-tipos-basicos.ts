import { Logger } from "../core/logger.service.ts";

// 03: any vs unknown:
let avengers: any = "Iron Man";
let justiceLeague: unknown = "Superman";

Logger({ avengers, justiceLeague }, "table");

// 04: Arrays vs Tuplas
export let numbers = [2, 4, 6, 8, 12, 14];
