import React from "react";
import {render, screen } from '@testing-library/react';
import "@testing-library/jest-dom";
import Hero from "../landing_page/home/Hero";

describe("Hero Component", () => {
    test("renders hero image", () => {
        render(<Hero/>);
        const heroImg = screen.getByAltText("Hero Image");
        expect(heroImg).toBeInTheDocument();
        expect(heroImg).toHaveAttribute("src", "media/images/homeHero.png");
    });

    test('renders signup btn', ()=> {
        render(<Hero/>);
        const signupButton = screen.getByRole("button", { name: "/Signup Now/i"});
        expect(signupButton).toBeInTheDocument();
        expect(signupButton).toHaveClass("btn-primary");
    })
});

