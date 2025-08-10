import React from "react";
import { Box, Container, Group, Stack, Text, Anchor, ActionIcon, Image } from "@mantine/core";
import {
	IconBrandFacebook,
	IconBrandTwitter,
	IconBrandLinkedin,
	IconBrandInstagram,
} from "@tabler/icons-react";
import logo from "../assets/logo_header.png";

const FooterSection = () => {
	const navLinks = [
		{ label: "TENTANG KAMI", href: "#tentang-kami" },
		{ label: "PANDUAN", href: "#panduan" },
		{ label: "TESTIMONIALS", href: "#testimonials" },
		{ label: "FAQ", href: "#faq" },
	];

	const handleNavClick = (e, href) => {
		e.preventDefault();
		const targetId = href.replace("#", "");
		const element = document.getElementById(targetId);
		if (element) {
			element.scrollIntoView({ behavior: "smooth" });
		}
	};

	return (
		<Box
			component="footer"
			style={{
				backgroundColor: "#1A748E",
				paddingTop: 60,
				paddingBottom: 40,
			}}
		>
			<Container size="xl">
				<Stack gap="xl" align="center">
					{/* Logo */}
					<Box style={{ transform: "scale(1.2)" }}>
						<Image src={logo} alt="Cuan Logo" height={90} width="auto" fit="contain" />
					</Box>

					{/* Navigation Links */}
					<Group gap={10}>
						{navLinks.map((link) => (
							<Anchor
								key={link.label}
								href={link.href}
								c="white"
								size="xs"
								fw={500}
								onClick={(e) => handleNavClick(e, link.href)}
								style={{
									textDecoration: "none",
									textTransform: "uppercase",
									letterSpacing: "0.5px",
									fontFamily: "'Poppins', sans-serif",
									transition: "color 0.3s ease",
									"&:hover": {
										color: "#FFD93D",
									},
								}}
								underline="never"
							>
								{link.label}
							</Anchor>
						))}
					</Group>

					{/* Description Text */}
					<Text
						size="sm"
						c="white"
						ta="center"
						maw={700}
						style={{
							lineHeight: 1.6,
							opacity: 0.9,
						}}
					>
						KucingCuan Agen Bongkar Resmi penukaran chip NeoParty terpercaya di
						Indonesia. Melayani member dengan profesional sejak 2024.
					</Text>

					{/* Social Media Icons */}
					<Group gap="md">
						<ActionIcon
							size="lg"
							variant="transparent"
							component="a"
							href="https://facebook.com"
							target="_blank"
							style={{
								color: "white",
								transition: "transform 0.3s ease, color 0.3s ease",
								"&:hover": {
									transform: "translateY(-3px)",
									color: "#FFD93D",
								},
							}}
						>
							<IconBrandFacebook size={24} />
						</ActionIcon>
						<ActionIcon
							size="lg"
							variant="transparent"
							component="a"
							href="https://twitter.com"
							target="_blank"
							style={{
								color: "white",
								transition: "transform 0.3s ease, color 0.3s ease",
								"&:hover": {
									transform: "translateY(-3px)",
									color: "#FFD93D",
								},
							}}
						>
							<IconBrandTwitter size={24} />
						</ActionIcon>
						<ActionIcon
							size="lg"
							variant="transparent"
							component="a"
							href="https://linkedin.com"
							target="_blank"
							style={{
								color: "white",
								transition: "transform 0.3s ease, color 0.3s ease",
								"&:hover": {
									transform: "translateY(-3px)",
									color: "#FFD93D",
								},
							}}
						>
							<IconBrandLinkedin size={24} />
						</ActionIcon>
						<ActionIcon
							size="lg"
							variant="transparent"
							component="a"
							href="https://instagram.com"
							target="_blank"
							style={{
								color: "white",
								transition: "transform 0.3s ease, color 0.3s ease",
								"&:hover": {
									transform: "translateY(-3px)",
									color: "#FFD93D",
								},
							}}
						>
							<IconBrandInstagram size={24} />
						</ActionIcon>
					</Group>

					{/* Copyright */}
					<Text
						size="xs"
						c="white"
						ta="center"
						style={{
							opacity: 0.7,
							marginTop: 20,
							paddingTop: 20,
							borderTop: "1px solid rgba(255,255,255,0.1)",
							width: "100%",
						}}
					>
						© {new Date().getFullYear()} CUAN. All rights reserved.
					</Text>
				</Stack>
			</Container>
		</Box>
	);
};

export default FooterSection;
