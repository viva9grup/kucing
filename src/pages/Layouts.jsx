import React, { useState, useEffect } from "react";
import {
	AppShell,
	Burger,
	Group,
	Button,
	Text,
	Container,
	Stack,
	Box,
	Anchor,
	Image,
	em,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import "@mantine/carousel/styles.css";
import logo from "../assets/logo_header.png";
import cloud_1 from "../assets/cloud_1.png";
import device_coin from "../assets/device_coin.png";
import device_left from "../assets/device_left.png";
import island_img from "../assets/island_img.png";
import bg_text from "../assets/bg_text.png";
import panduan_cat from "../assets/panduan_cat.png";
import TestimonialsSection from "../components/TestimonialsSection";
import FAQSection from "../components/FAQSection";
import SupportSection from "../components/SupportSection";
import FooterSection from "../components/FooterSection";
import CustomerCareButton from "../components/CustomerCareButton";
import { tutorials, navLinks } from "../seeders/seeders";
import HeroSection from "../components/HeroSection";
import JoinUsSection from "../components/JoinUsSection";
import AboutUsSection from "../components/AboutUsSection";
import PanduanSection from "../components/PanduanSection";

const Layouts = () => {
	const isMobile = useMediaQuery(`(max-width: ${em(768)})`);
	const isDimension1280 = useMediaQuery(`(max-width: 1280px)`);
	const [openedVid, setOpenedVid] = useState(false);
	const [selectedVideo, setSelectedVideo] = useState(null);
	const [opened, { toggle }] = useDisclosure();
	const [activeLink, setActiveLink] = useState("ABOUT");

	// Handle scroll to update active link based on current section
	useEffect(() => {
		const handleScroll = () => {
			const sections = ["tentang-kami", "panduan", "testimonials", "faq", "features"];
			const scrollPosition = window.scrollY + 100;

			for (const section of sections) {
				const element = document.getElementById(section);
				if (element) {
					const { offsetTop, offsetHeight } = element;
					if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
						setActiveLink(section.toUpperCase().replace("-", " "));
						break;
					}
				}
			}
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const handleNavClick = (e, link) => {
		e.preventDefault();
		setActiveLink(link.label);
		const targetId = link.href.replace("#", "");
		const element = document.getElementById(targetId);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<AppShell
			header={{ height: 90 }}
			navbar={{
				width: 300,
				breakpoint: "md",
				collapsed: { desktop: true, mobile: !opened },
			}}
			padding={0}
			styles={{
				main: {
					background: "linear-gradient(to bottom, #42B6C5, #56CAE9, #1FBFF8, #055D7D)",
					minHeight: "100vh",
					overflowX: "hidden",
				},
			}}
		>
			<AppShell.Header
				style={{
					backgroundColor: "#2ea0afe4",
					borderBottom: "none",
					fontFamily: "'Poppins', sans-serif",
					zIndex: 1000,
				}}
			>
				<Container size="xl" h="100%">
					<Group h="100%" justify="space-between">
						{/* Logo */}
						<Box>
							<Image
								src={logo}
								alt="Cuan Logo"
								height={70}
								width="auto"
								fit="contain"
							/>
						</Box>

						{/* Desktop Navigation */}
						<Group gap={0} visibleFrom="md" h="100%">
							{navLinks.map((link) => (
								<Anchor
									key={link.label}
									href={link.href}
									c="white"
									size="sm"
									fw={500}
									px={20}
									onClick={(e) => handleNavClick(e, link)}
									style={{
										textDecoration: "none",
										letterSpacing: "0.5px",
										fontFamily: "'Poppins', sans-serif",
										backgroundColor:
											activeLink === link.label
												? "rgba(255, 255, 255, 0.2)"
												: "transparent",
										transition: "background-color 0.3s ease",
										cursor: "pointer",
										height: "100%",
										display: "flex",
										alignItems: "center",
										"&:hover": {
											backgroundColor:
												activeLink === link.label
													? "rgba(255, 255, 255, 0.3)"
													: "rgba(255, 255, 255, 0.1)",
										},
									}}
									underline="never"
								>
									{link.label}
								</Anchor>
							))}
							<Group gap={10} ml={30} h="100%" align="center">
								<Button
									component="a"
									target="_blank"
									href="https://register.hidupcuan.org/versi-terbaru"
									variant="filled"
									color="#1A748E"
									radius="xl"
									style={{
										fontFamily: "'Sansita One', cursive",
										backgroundColor: "#1A748E",
										fontWeight: 400,
										"&:hover": {
											backgroundColor: "#155A6E",
										},
									}}
								>
									Download Cuan APK
								</Button>
								<Button
									component="a"
									target="_blank"
									href="https://neol.ink/apkneo"
									variant="outline"
									color="white"
									radius="xl"
									style={{
										fontFamily: "'Sansita One', cursive",
										backgroundColor: "#49b6cc",
										fontWeight: 400,
										"&:hover": {
											backgroundColor: "#155A6E",
										},
									}}
								>
									Download Neo Party APK
								</Button>
							</Group>
						</Group>

						{/* Mobile Burger */}
						<Burger
							opened={opened}
							onClick={toggle}
							hiddenFrom="md"
							size="sm"
							color="white"
						/>
					</Group>
				</Container>
			</AppShell.Header>

			{/* Mobile Navigation */}
			<AppShell.Navbar py="md" px={4} style={{ backgroundColor: "#2ea0afe4", zIndex: 999 }}>
				<Stack gap="xs">
					{navLinks.map((link) => (
						<Button
							key={link.label}
							variant="subtle"
							component="a"
							href={link.href}
							fullWidth
							c="white"
							justify="flex-start"
							onClick={(e) => {
								handleNavClick(e, link);
								toggle();
							}}
							style={{
								fontFamily: "'Poppins', sans-serif",
								backgroundColor:
									activeLink === link.label
										? "rgba(255, 255, 255, 0.2)"
										: "transparent",
								"&:hover": {
									backgroundColor:
										activeLink === link.label
											? "rgba(255, 255, 255, 0.3)"
											: "rgba(255, 255, 255, 0.1)",
								},
							}}
						>
							{link.label}
						</Button>
					))}
					<Stack gap="xs" mt="md">
						<Button
							component="a"
							target="_blank"
							href="https://register.hidupcuan.org/versi-terbaru"
							variant="filled"
							color="#1A748E"
							radius="xl"
							style={{
								fontFamily: "'Sansita One', cursive",
								backgroundColor: "#1A748E",
								fontWeight: 400,
								"&:hover": {
									backgroundColor: "#155A6E",
								},
							}}
						>
							Download Cuan APK
						</Button>
						<Button
							component="a"
							target="_blank"
							href="https://neol.ink/apkneo"
							variant="outline"
							color="white"
							radius="xl"
							style={{
								fontFamily: "'Sansita One', cursive",
								backgroundColor: "#49b6cc",
								fontWeight: 400,
								"&:hover": {
									backgroundColor: "#155A6E",
								},
							}}
						>
							Download Neo Party APK
						</Button>
					</Stack>
				</Stack>
			</AppShell.Navbar>

			<AppShell.Main>
				<Box
					style={{
						position: "relative",
						width: "100%",
						maxWidth: 1920,
						margin: "0 auto",
					}}
				>
					{/* Hero Section dengan Carousel */}
					<HeroSection isMobile={isMobile} />

					{/* First Section - Join Us */}
					<JoinUsSection
						isMobile={isMobile}
						isDimension1280={isDimension1280}
						cloud_1={cloud_1}
						island_img={island_img}
						device_coin={device_coin}
					/>

					{/* Tentang Kami Section */}
					<AboutUsSection
						isMobile={isMobile}
						isDimension1280={isDimension1280}
						cloud_1={cloud_1}
						bg_text={bg_text}
						device_left={device_left}
					/>

					{/* Panduan Section */}
					<PanduanSection
						isMobile={isMobile}
						panduan_cat={panduan_cat}
						openedVid={openedVid}
						selectedVideo={selectedVideo}
						tutorials={tutorials}
						setOpenedVid={setOpenedVid}
						setSelectedVideo={setSelectedVideo}
					/>

					{/* Testimonials Section */}
					<TestimonialsSection />

					{/* FAQ Section */}
					<FAQSection />

					{/* Support Section */}
					<SupportSection />

					{/* Footer Section */}
					<FooterSection />

					{/* Customer Care Button - Fixed position relative to root container */}
					<Box
						style={{
							position: "fixed",
							bottom: 20,
							right: 20,
							zIndex: 1000,
						}}
					>
						<CustomerCareButton liveChatUrl="https://tawk.to/chat/67f9111ed014271912746be8/1ioieloaf" />
					</Box>
				</Box>
			</AppShell.Main>
		</AppShell>
	);
};

export default Layouts;
