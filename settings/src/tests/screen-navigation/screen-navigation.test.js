/**
 * External dependencies
 */
import { render, screen } from '@testing-library/react';
import { vi } from 'vitest';

/**
 * Local dependencies
 */
import ScreenNavigation from '../../components/screen-navigation';

vi.mock( '../../components/screen-link', () => ( {
	default: ( { screen: targetScreen, ariaLabel, anchorText } ) => (
		<a href={ `?screen=${ targetScreen }` } aria-label={ ariaLabel }>
			{ anchorText }
		</a>
	),
} ) );

describe( 'ScreenNavigation', () => {
	it( 'should render title, back link, and children inside the screen card', () => {
		const { container } = render(
			<ScreenNavigation screen="totp" title="Two-Factor App">
				<p>Screen body</p>
			</ScreenNavigation>
		);

		expect( screen.getByRole( 'heading', { name: 'Two-Factor App' } ) ).toBeTruthy();
		expect(
			screen
				.getByRole( 'link', { name: 'Back to the account status page' } )
				.getAttribute( 'href' )
		).toBe( '?screen=home' );
		expect( container.querySelector( '.wporg-2fa__totp' )?.textContent ).toContain(
			'Screen body'
		);
	} );

	it( 'should hide the back link when canNavigate is false', () => {
		render(
			<ScreenNavigation screen="first-time" title="Welcome" canNavigate={ false }>
				<p>Onboarding</p>
			</ScreenNavigation>
		);

		expect(
			screen.queryByRole( 'link', { name: 'Back to the account status page' } )
		).toBeNull();
		expect( screen.getByText( 'Onboarding' ) ).toBeTruthy();
	} );
} );
