import { NextResponse } from 'next/server';
import {promises as fs} from 'fs';
import path from 'path';

export async function POST (request) {
    try {
        const data = await request.formData();
        const files = data.getAll('file'); 
        if(!files || files.length === 0) {
            return NextResponse.json({error: 'No files uploaded'}, {status: 400});
        }

        // Ensure the uploads directory exists
        const uploadDir = path.join(process.cwd(),'public', 'uploads');
        await fs.mkdir(uploadDir, {recursive: true});

        // Upload all files
        const uploadedPaths = [];
        
        for (const file of files) {
            // Convert the file to a buffer
            const bytes = await file.arrayBuffer();
            const buffer = Buffer.from(bytes);

            // Save the file to the uploads directory
            const filePath = path.join(uploadDir, file.name);
            await fs.writeFile(filePath, buffer);
            
            uploadedPaths.push(`/uploads/${file.name}`);
        }

        return NextResponse.json({
            message: 'Files uploaded successfully',
            paths: uploadedPaths
        });
    } catch (error) {
        console.error('Error uploading file:', error);
        return NextResponse.json({error: 'Internal Server Error'}, {status: 500});
    }
};