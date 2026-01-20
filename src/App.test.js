import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import '@testing-library/jest-dom';
import App from './App';

test('button is disabled initially and enabled when fields are filled', async () => {
  const user = userEvent.setup();
  const logSpy = jest.spyOn(console, 'log').mockImplementation(() => { });
  render(<App />);

  const userField = screen.getByPlaceholderText(/username/i);
  const passField = screen.getByPlaceholderText(/password/i);
  const submitBtn = screen.getByRole('button');

  const userText = "tonystark";
  const passText = "ironman123";

  // 
  // 1. Initial State: Disabled
  expect(submitBtn).toBeDisabled();

  // 2. Partial Input: Still Disabled
  await user.type(userField, userText);
  expect(submitBtn).toBeDisabled();

  // 3. Full Input: Enabled
  await user.type(passField, passText);
  expect(submitBtn).toBeEnabled();

  // 4. Check for the log message
  await user.click(screen.getByRole('button'));

  expect(logSpy).toHaveBeenCalledWith(
    expect.stringContaining('Submitted without form tag:'),
    { username: userText, password: passText }
  );

  logSpy.mockRestore();

  // 5. Clear Input: Disabled again
  await user.clear(userField);
  expect(submitBtn).toBeDisabled();
});



