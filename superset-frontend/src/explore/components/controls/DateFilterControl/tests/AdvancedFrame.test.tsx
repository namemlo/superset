/**
 * Licensed to the Apache Software Foundation (ASF) under one
 * or more contributor license agreements.  See the NOTICE file
 * distributed with this work for additional information
 * regarding copyright ownership.  The ASF licenses this file
 * to you under the Apache License, Version 2.0 (the
 * "License"); you may not use this file except in compliance
 * with the License.  You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing,
 * software distributed under the License is distributed on an
 * "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY
 * KIND, either express or implied.  See the License for the
 * specific language governing permissions and limitations
 * under the License.
 */
import { render, screen, userEvent } from 'spec/helpers/testing-library';
import { AdvancedFrame } from '../components';

test('shows only a start and an end calendar', () => {
  render(<AdvancedFrame onChange={jest.fn()} value="" />);
  expect(screen.getByPlaceholderText('Start date')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('End date')).toBeInTheDocument();
  expect(screen.getAllByRole('textbox')).toHaveLength(2);
});

test('sends the start day at midnight and keeps the end', async () => {
  const onChange = jest.fn();
  render(<AdvancedFrame onChange={onChange} value="today : tomorrow" />);
  const input = screen.getByPlaceholderText('Start date');
  await userEvent.click(input);
  await userEvent.type(input, '2026-12-01{enter}');
  expect(onChange).toHaveBeenLastCalledWith('2026-12-01T00:00:00 : tomorrow');
});

test('includes the chosen end day in the range', async () => {
  const onChange = jest.fn();
  render(<AdvancedFrame onChange={onChange} value="today : tomorrow" />);
  const input = screen.getByPlaceholderText('End date');
  await userEvent.click(input);
  await userEvent.type(input, '2026-12-31{enter}');
  expect(onChange).toHaveBeenLastCalledWith('today : 2027-01-01T00:00:00');
});
