
import { SarvamAIClient } from "sarvamai";

async function main() {
    try {
        const client = new SarvamAIClient({
            apiSubscriptionKey: "sk_m767qxq6_ibtE6mQluocwajDEuDlMoGIE"
        });



        console.log("\n🔤 Translating Text...\n");

        const textResponse = await client.text.translate({
            // input: "Kal office mein 3 meetings thi aur 1 deadline miss hui",
            input:" एआई का हिंदी टाइपिंग कीबोर्ड अंग्रेजी में लिखे हिंदी शब्दों को हिंदी में बदल देता है, जिससे तेजी से लिखना आसान हो जाता है। ",

            source_language_code:'auto',
            target_language_code: "en-IN"
        });

        console.log("👉 Original Text:");
        console.log("Kal office mein 3 meetings thi...\n");

        console.log("✅ Translated to English:");
        console.log(textResponse.translated_text);


        // ================================
        // 🎤 2. AUDIO → ENGLISH TEXT
        // ===========================
        // =====
        console.log("\n🎧 Processing Audio...\n");

        const job = await client.speechToTextJob.createJob({
            model: "saaras:v3",
            mode: "transcribe",
            languageCode: "en-IN",
            withDiarization: false
        });

        // const audioPaths = ["./audio1.m4a"];
        const audioPaths = ["./audio2.m4a"]; // add your audio file here

         // add your audio file here

        await job.uploadFiles(audioPaths);
        await job.start();

        console.log("⏳ Waiting for transcription...");
        await job.waitUntilComplete();

        const results = await job.getFileResults();

        console.log(`\n✅ Successful: ${results.successful.length}`);

        // Download output
        if (results.successful.length > 0) {
            await job.downloadOutputs("./output");
            console.log("📁 Audio transcription saved in ./output");
        }

    } catch (error) {
        console.error(" Error:", error);
    }
}

main();

