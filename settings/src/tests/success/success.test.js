/**
 * External dependencies
 */
import { act, render } from '@testing-library/react';
import { vi } from 'vitest';

/**
 * Local dependencies
 */
import Success from '../../components/success';

describe( 'Success', () => {
	beforeEach( () => {
		vi.useFakeTimers();
	} );

	afterEach( () => {
		vi.useRealTimers();
	} );

	it( 'should display the message and call afterTimeout once after 3000ms', () => {
		const afterTimeout = vi.fn();

		const { container, rerender } = render(
			<Success message="All set!" afterTimeout={ afterTimeout } />
		);

		expect( container.querySelector( '.wporg-2fa__success' )?.textContent ).toContain(
			'All set!'
		);
		expect( afterTimeout ).not.toHaveBeenCalled();

		// Re-rendering should not schedule a second timer.
		rerender( <Success message="All set!" afterTimeout={ afterTimeout } /> );

		act( () => {
			vi.advanceTimersByTime( 2999 );
		} );
		expect( afterTimeout ).not.toHaveBeenCalled();

		act( () => {
			vi.advanceTimersByTime( 1 );
		} );
		expect( afterTimeout ).toHaveBeenCalledTimes( 1 );
	} );
} );
