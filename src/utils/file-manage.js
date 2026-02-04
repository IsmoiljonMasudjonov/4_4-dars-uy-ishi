import { join } from "path";
import { writeFile, readFile } from "fs/promises";

const filePath = join(process.cwd(), "/src/data/students.json");

export async function getData(){
    const students = await readFile(filePath, "UTF-8");
    return JSON.parse(students);
};

export async function addData(data){
    await writeFile(filePath, JSON.stringify(data, null, 2));
}