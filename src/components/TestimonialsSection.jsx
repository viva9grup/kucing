import React from "react";
import {
	Box,
	Container,
	Stack,
	Title,
	Text,
	Group,
	Button,
	Card,
	Avatar,
	rem,
} from "@mantine/core";
import { Carousel } from "@mantine/carousel";
import { useMediaQuery } from "@mantine/hooks";

const TestimonialsSection = () => {
	const isMobile = useMediaQuery("(max-width: 768px)");

	const testimonials = [
		{
			id: 1,
			name: "Sarah Turner",
			avatar: "https://i.pinimg.com/originals/38/d3/1f/38d31f293e53db300513035d1925dd10.jpg",
			testimonial:
				"CUAN telah membuat pengelolaan token Chubs saya menjadi jauh lebih mudah!",
		},
		{
			id: 2,
			name: "En. Agung",
			avatar: "https://i.pinimg.com/736x/ff/98/dc/ff98dcad048dc33945ba5390274302b3.jpg",
			testimonial: "Saya sangat menyukai betapa aman dan ramah pengguna CUAN ini.",
		},
		{
			id: 3,
			name: "Oscar",
			avatar: "https://i.pinimg.com/736x/d4/bc/ed/d4bced7606022f29d1683faee5a9e097.jpg",
			testimonial: "Menukar token dengan uang tunai sangat mudah dengan CUAN.",
		},
		{
			id: 4,
			name: "Mai Lin",
			avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu1c74-3JkS-4OfFSJ0HFe9pQlkbS3Ru7LxA&s",
			testimonial: "CUAN merupakan terobosan besar bagi pemegang token Chubs.",
		},
		{
			id: 5,
			name: "Syahfitri Anggun",
			avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5ijyxaS2nCzaARgNDeknC8zPUOf5eh2C8pg&s",
			testimonial: "CUAN mudah dan menguntungkan!",
		},
		{
			id: 6,
			name: "Erna Tanjung",
			avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRTmED1j8HJtr2QEO5f8P04r_aRSJhFzif-TQ&s",
			testimonial: "Saya sangat menyukai betapa amanah CUAN ini.",
		},
		{
			id: 7,
			name: "Bambang Sutejo",
			avatar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3Cdt0GIbgswbJwk1VibZL-ImGSbfeaI7fOQ&s",
			testimonial: "Mantap cuan, CS nya response cepat.",
		},
		{
			id: 8,
			name: "Chandra Kirana",
			avatar: "https://i.pinimg.com/originals/df/53/23/df5323bc4e9a6c6b8331dfa58923c4a0.jpg?nii=t",
			testimonial: "Saya sangat menyukai aplikasi CUAN ini serta pelayanan nya",
		},
	];

	// Group testimonials for mobile view (4 items per slide)
	const mobileTestimonialGroups = [];
	for (let i = 0; i < testimonials.length; i += 4) {
		mobileTestimonialGroups.push(testimonials.slice(i, i + 4));
	}

	// Duplicate testimonials for desktop infinite scroll effect
	const desktopTestimonials = [...testimonials, ...testimonials];

	return (
		<Box
			id="testimonials"
			py={{ base: 60, md: 50 }}
			style={{
				position: "relative",
				overflow: "hidden",
				// background: "linear-gradient(135deg, #5AD3EA 0%, #4AC7E0 100%)",
			}}
		>
			{/* Decorative circles */}
			<Box
				style={{
					position: "absolute",
					top: -100,
					right: -100,
					width: 300,
					height: 300,
					borderRadius: "50%",
					background: "rgba(255, 255, 255, 0.1)",
				}}
			/>
			<Box
				style={{
					position: "absolute",
					bottom: -150,
					left: -150,
					width: 400,
					height: 400,
					borderRadius: "50%",
					background: "rgba(255, 255, 255, 0.08)",
				}}
			/>

			<Container size="xl" style={{ position: "relative", zIndex: 1 }}>
				<Stack gap="xl">
					{/* Section Title */}
					<Stack gap="xs" align="center" ta="center" mb="xl">
						<Title
							order={2}
							size={rem(48)}
							c="white"
							style={{
								fontFamily: "'Sansita One', cursive",
								textShadow: "2px 2px 4px rgba(0,0,0,0.1)",
							}}
						>
							Apa Kata Pengguna Kami
						</Title>
						<Text size="xl" c="white" fw={500}>
							Dengarkan testimoni dari komunitas pengguna kami yang puas tentang
							pengalaman mereka dengan CUAN.
						</Text>
					</Stack>

					{/* Desktop Carousel */}
					{!isMobile && (
						<Box style={{ maxWidth: "100%", margin: "0 auto" }}>
							<Carousel
								withIndicators
								withControls={false}
								height={280}
								slideSize="25%"
								slideGap="md"
								loop
								align="start"
								slidesToScroll={1}
								styles={{
									indicators: {
										bottom: -40,
									},
									indicator: {
										width: rem(12),
										height: rem(12),
										backgroundColor: "rgba(255, 255, 255, 0.5)",
										"&[data-active]": {
											backgroundColor: "white",
											width: rem(30),
										},
										transition: "all 0.3s ease",
									},
								}}
							>
								{desktopTestimonials.map((testimonial, index) => (
									<Carousel.Slide key={`desktop-${testimonial.id}-${index}`}>
										<Card
											shadow="none"
											radius="xl"
											p="xl"
											h="100%"
											style={{
												backgroundColor: "rgba(255, 255, 255, 0.15)",
												backdropFilter: "blur(10px)",
												border: "2px solid rgba(255, 255, 255, 0.3)",
												transition: "all 0.3s ease",
												display: "flex",
												flexDirection: "column",
												justifyContent: "center",
											}}
										>
											<Stack align="center" gap="md" h="100%">
												<Avatar
													src={testimonial.avatar}
													size={80}
													radius="50%"
													style={{
														border: "3px solid white",
														boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
													}}
												/>
												<Stack gap="xs" align="center">
													<Text size="lg" fw={800} c="white">
														{testimonial.name}
													</Text>
													<Text
														size="md"
														c="white"
														ta="center"
														style={{ lineHeight: 1.6 }}
													>
														{testimonial.testimonial}
													</Text>
												</Stack>
											</Stack>
										</Card>
									</Carousel.Slide>
								))}
							</Carousel>
						</Box>
					)}

					{/* Mobile Carousel - Horizontal scroll with vertical layout */}
					{isMobile && (
						<Box style={{ maxWidth: "100%", margin: "0 auto" }}>
							<Carousel
								withIndicators
								withControls={false}
								height="auto"
								slideSize="100%"
								slideGap={"sm"}
								loop={false}
								align="start"
								slidesToScroll={1}
								styles={{
									indicators: {
										bottom: -40,
										display: "flex",
										justifyContent: "center",
										gap: rem(8),
									},
									indicator: {
										width: rem(12),
										height: rem(12),
										backgroundColor: "rgba(255, 255, 255, 0.5)",
										"&[data-active]": {
											backgroundColor: "white",
											width: rem(30),
										},
										transition: "all 0.3s ease",
									},
								}}
							>
								{mobileTestimonialGroups.map((group, groupIndex) => (
									<Carousel.Slide key={`mobile-group-${groupIndex}`}>
										<Stack gap="md">
											{group.map((testimonial) => (
												<Card
													key={`mobile-${testimonial.id}`}
													shadow="none"
													radius="xl"
													p="lg"
													style={{
														backgroundColor:
															"rgba(255, 255, 255, 0.15)",
														backdropFilter: "blur(10px)",
														border: "2px solid rgba(255, 255, 255, 0.3)",
														transition: "all 0.3s ease",
													}}
												>
													<Stack gap="md" align="center" justify="center">
														<Avatar
															src={testimonial.avatar}
															size={60}
															radius="50%"
															style={{
																border: "3px solid white",
																boxShadow:
																	"0 4px 12px rgba(0,0,0,0.1)",
															}}
														/>
														<Stack gap={4} style={{ flex: 1 }}>
															<Text
																size="md"
																fw={700}
																c="white"
																ta={"center"}
															>
																{testimonial.name}
															</Text>
															<Text
																size="sm"
																c="white"
																ta={"center"}
																maw={250}
																style={{ lineHeight: 1.5 }}
															>
																{testimonial.testimonial}
															</Text>
														</Stack>
													</Stack>
												</Card>
											))}
										</Stack>
									</Carousel.Slide>
								))}
							</Carousel>
						</Box>
					)}

					{/* CTA Button */}
					<Group justify="center" mt={isMobile ? "80px" : "60px"}>
						<Button
							size="lg"
							radius="xl"
							style={{
								backgroundColor: "#2C7A8A",
								color: "white",
								fontFamily: "'Sansita One', cursive",
								fontSize: rem(18),
								fontWeight: 400,
								padding: "12px 40px",
								boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
								transition: "all 0.3s ease",
							}}
							onMouseEnter={(e) => {
								e.currentTarget.style.backgroundColor = "#245F6B";
								e.currentTarget.style.transform = "translateY(-2px)";
								e.currentTarget.style.boxShadow = "0 6px 16px rgba(0,0,0,0.3)";
							}}
							onMouseLeave={(e) => {
								e.currentTarget.style.backgroundColor = "#2C7A8A";
								e.currentTarget.style.transform = "translateY(0)";
								e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
							}}
						>
							Mulai Sekarang
						</Button>
					</Group>
				</Stack>
			</Container>
		</Box>
	);
};

export default TestimonialsSection;
