    // "dev": "nodemon server.js",
    



//     import { SarvamAIClient } from "sarvamai";

// async function main() {
//     const client = new SarvamAIClient({
//         apiSubscriptionKey: "YOUR_API_KEY"
//     });

//     // Create batch job — change mode as needed
//     const job = await client.speechToTextJob.createJob({
//         model: "saaras:v3",
//         mode: "transcribe",
//         languageCode: "unknown",
//         withDiarization: true,
//         numSpeakers: 2
//     });

//     // Upload and process files
//     const audioPaths = ["path/to/audio1.mp3", "path/to/audio2.mp3"];
//     await job.uploadFiles(audioPaths);
//     await job.start();

//     // Wait for completion
//     await job.waitUntilComplete();

//     // Check file-level results
//     const fileResults = await job.getFileResults();

//     console.log(`\nSuccessful: ${fileResults.successful.length}`);
//     for (const f of fileResults.successful) {
//         console.log(`  ✓ ${f.file_name}`);
//     }

//     console.log(`\nFailed: ${fileResults.failed.length}`);
//     for (const f of fileResults.failed) {
//         console.log(`  ✗ ${f.file_name}: ${f.error_message}`);
//     }

//     // Download outputs for successful files
//     if (fileResults.successful.length > 0) {
//         await job.downloadOutputs("./output");
//         console.log(`\nDownloaded ${fileResults.successful.length} file(s) to: ./output`);
//     }
// }

// main().catch(console.error);



import { SarvamAIClient } from "sarvamai";

async function main() {
    try {
        // 🔑 Initialize client
        const client = new SarvamAIClient({
            apiSubscriptionKey: "sk_m767qxq6_ibtE6mQluocwajDEuDlMoGIE" // replace with your API key
        });

        // 🎯 Create speech-to-text job
        const job = await client.speechToTextJob.createJob({
            model: "saaras:v3",
            mode: "transcribe",
            languageCode: "unknown",
            withDiarization: true,
            numSpeakers: 2
        });

        // 🎧 Audio file paths
        const audioPaths = [
            "./audio1.m4a",
            // "./audio2.mp3"
        ];

        // 📤 Upload files
        console.log("Uploading files...");
        await job.uploadFiles(audioPaths);

        // 🚀 Start job
        console.log("Starting transcription...");
        await job.start();

        // ⏳ Wait until job completes
        console.log("Processing...");
        await job.waitUntilComplete();

        // 📊 Get results
        const fileResults = await job.getFileResults();

        console.log(`\n✅ Successful: ${fileResults.successful.length}`);
        for (const f of fileResults.successful) {
            console.log(`  ✓ ${f.file_name}`);
        }

        console.log(`\n❌ Failed: ${fileResults.failed.length}`);
        for (const f of fileResults.failed) {
            console.log(`  ✗ ${f.file_name}: ${f.error_message}`);
        }

        // 📥 Download outputs
        if (fileResults.successful.length > 0) {
            await job.downloadOutputs("./output");
            console.log(`\n📁 Downloaded files to: ./output`);
        }

    } catch (error) {
        console.error("❌ Error:", error);
    }
}

// ▶️ Run program
main();