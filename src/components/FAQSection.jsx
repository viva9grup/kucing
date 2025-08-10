import React, { useState } from "react";
import { Box, Container, Stack, Title, Text, Accordion, rem, Image } from "@mantine/core";
import { IconChevronDown } from "@tabler/icons-react";

const FAQSection = () => {
	const [value, setValue] = useState(null);

	const faqData = [
		{
			value: "secure",
			question: "Apakah CUAN aman?",
			answer: "Ya, CUAN menggunakan enkripsi canggih dan protokol keamanan untuk melindungi token game dan informasi pribadi Anda. Semua transaksi dilindungi dengan langkah-langkah keamanan setara bank.",
		},
		{
			value: "tokens",
			question: "Apa yang bisa saya lakukan dengan token saya di CUAN?",
			answer: "Dengan CUAN, Anda dapat dengan mudah melakukan deposit token, menariknya, memeriksa saldo Anda secara real-time, dan menukar token game Anda menjadi uang tunai sungguhan. Platform kami menyediakan pengalaman yang lancar untuk mengelola semua aset game Anda.",
		},
		{
			value: "started",
			question: "Bagaimana cara memulainya?",
			answer: "Memulainya sangat mudah! Unduh aplikasi CUAN APK dari situs web kami, buat akun Anda menggunakan nomor telepon, verifikasi identitas Anda, dan Anda siap untuk mulai mengelola token game Anda.",
		},
		{
			value: "missions",
			question: "Apa itu misi harian?",
			answer: "Misi harian adalah tugas khusus yang dapat Anda selesaikan untuk mendapatkan hadiah bonus dan token. Tugas-tugas ini meliputi aktivitas seperti login setiap hari, menyelesaikan transaksi, atau berpartisipasi dalam acara platform.",
		},
		{
			value: "invite",
			question: "Bagaimana cara mengundang teman?",
			answer: "Anda dapat mengundang teman melalui bagian referensi di aplikasi. Bagikan kode refferal unik atau tautan Anda, dan ketika teman-teman Anda mendaftar dan melakukan transaksi pertama mereka, keduanya akan mendapatkan token bonus!",
		},
	];

	// Cloud component for decoration
	const Cloud = ({ style }) => (
		<Box style={style}>
			<svg width="150" height="80" viewBox="0 0 150 80" fill="none">
				<path
					d="M30 40C30 29 39 20 50 20C58 20 65 25 68 32C69 31 71 30 73 30C78 30 82 34 82 39C87 41 90 46 90 52C90 59 84 65 77 65H35C26 65 19 58 19 49C19 42 23 36 29 34C29 36 30 38 30 40Z"
					fill="rgba(255, 255, 255, 0.85)"
				/>
				<circle cx="100" cy="35" r="15" fill="rgba(255, 255, 255, 0.8)" />
				<circle cx="120" cy="40" r="20" fill="rgba(255, 255, 255, 0.8)" />
			</svg>
		</Box>
	);

	return (
		<Box
			py={{ base: 60, md: 100 }}
			id="faq"
			style={{
				// background: "linear-gradient(180deg, #2FBCF0 0%, #4ECFFF 100%)",
				position: "relative",
				overflow: "hidden",
			}}
		>
			{/* Top right cloud */}
			<Cloud
				style={{
					position: "absolute",
					top: 50,
					right: -20,
					transform: "scale(1.5)",
					opacity: 0.6,
				}}
			/>

			{/* Bottom left cloud */}
			<Cloud
				style={{
					position: "absolute",
					bottom: 80,
					left: -30,
					transform: "scale(1.2) rotate(15deg)",
					opacity: 0.5,
				}}
			/>

			{/* Bottom right cloud */}
			<Cloud
				style={{
					position: "absolute",
					bottom: 40,
					right: 100,
					transform: "scale(0.8)",
					opacity: 0.4,
				}}
			/>

			<Container size="lg" style={{ position: "relative", zIndex: 1 }}>
				<Stack gap="xl">
					{/* Section Title */}
					<Stack gap="xs" align="center" ta="center" mb="xl">
						<Title
							order={2}
							size={rem(38)}
							c="white"
							style={{
								fontFamily: "'Sansita One', cursive",
								// fontStyle: "italic",
								textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
							}}
						>
							Pertanyaan Yang Sering Diajukan
						</Title>
						<Text size="xl" c="white" fw={500}>
							Temukan jawaban atas pertanyaan umum tentang CUAN.
						</Text>
					</Stack>

					{/* FAQ Accordion */}
					<Accordion
						value={value}
						onChange={setValue}
						radius="xl"
						chevron={<IconChevronDown size={24} />}
						styles={{
							item: {
								backgroundColor: "#FFF8DC",
								border: "none",
								borderRadius: "20px",
								marginBottom: "16px",
								overflow: "hidden",
								boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
								"&[dataActive]": {
									backgroundColor: "#FFF8DC",
								},
							},
							control: {
								padding: "20px 30px",
								borderRadius: "20px",
								backgroundColor: "#FFF8DC",
								color: "#D2691E",
								fontSize: rem(18),
								// fontFamily: "'Sansita One', cursive",
								"&:hover": {
									backgroundColor: "#FFF8DC",
								},
								"&[dataActive]": {
									backgroundColor: "#FFF8DC",
								},
							},
							chevron: {
								color: "#D2691E",
								width: rem(32),
								height: rem(32),
								"&[dataRotate]": {
									transform: "rotate(180deg)",
								},
							},
							content: {
								padding: "0 30px 20px 30px",
								color: "#8B4513",
								fontSize: rem(16),
								lineHeight: 1.6,
							},
							label: {
								color: "#D2691E",
								fontWeight: 700,
							},
						}}
					>
						{faqData.map((faq) => (
							<Accordion.Item key={faq.value} value={faq.value}>
								<Accordion.Control>{faq.question}</Accordion.Control>
								<Accordion.Panel>
									<Text fw={400}>{faq.answer}</Text>
								</Accordion.Panel>
							</Accordion.Item>
						))}
					</Accordion>
				</Stack>
			</Container>

			{/* Additional decorative elements */}
			<Box
				style={{
					position: "absolute",
					top: "20%",
					left: 50,
					width: 6,
					height: 6,
					borderRadius: "50%",
					backgroundColor: "rgba(255, 255, 255, 0.4)",
					boxShadow: "0 0 10px rgba(255, 255, 255, 0.4)",
				}}
			/>
			<Box
				style={{
					position: "absolute",
					top: "40%",
					right: 80,
					width: 8,
					height: 8,
					borderRadius: "50%",
					backgroundColor: "rgba(255, 255, 255, 0.3)",
					boxShadow: "0 0 10px rgba(255, 255, 255, 0.3)",
				}}
			/>
			<Box
				style={{
					position: "absolute",
					bottom: "30%",
					left: 100,
					width: 4,
					height: 4,
					borderRadius: "50%",
					backgroundColor: "rgba(255, 255, 255, 0.5)",
					boxShadow: "0 0 10px rgba(255, 255, 255, 0.5)",
				}}
			/>
		</Box>
	);
};

export default FAQSection;
