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
import { t } from '@apache-superset/core/translation';
import { SEPARATOR } from '@superset-ui/core';
import { Col, DatePicker, Row } from '@superset-ui/core/components';
import type { Dayjs } from 'dayjs';
import { FrameComponentProps } from 'src/explore/components/controls/DateFilterControl/types';
import { DAYJS_FORMAT } from '../utils';

function getAdvancedRange(value: string): string {
  if (value.includes(SEPARATOR)) {
    return value;
  }
  if (value.startsWith('Last')) {
    return [value, ''].join(SEPARATOR);
  }
  if (value.startsWith('Next')) {
    return ['', value].join(SEPARATOR);
  }
  return SEPARATOR;
}

export function AdvancedFrame(props: FrameComponentProps) {
  const advancedRange = getAdvancedRange(props.value || '');
  const [since, until] = advancedRange.split(SEPARATOR);
  if (advancedRange !== props.value) {
    props.onChange(getAdvancedRange(props.value || ''));
  }

  function onChange(control: 'since' | 'until', value: string) {
    if (control === 'since') {
      props.onChange(`${value}${SEPARATOR}${until}`);
    } else {
      props.onChange(`${since}${SEPARATOR}${value}`);
    }
  }

  const getPopupContainer = (triggerNode: HTMLElement) =>
    props.isOverflowingFilterBar
      ? (triggerNode.parentNode as HTMLElement)
      : document.body;

  // The range end is exclusive, so the chosen end day is sent as the next day.
  return (
    <Row gutter={16}>
      <Col span={12}>
        <DatePicker
          placeholder={t('Start date')}
          getPopupContainer={getPopupContainer}
          onChange={(date: Dayjs | null) => {
            if (date) {
              onChange('since', date.startOf('day').format(DAYJS_FORMAT));
            }
          }}
        />
      </Col>
      <Col span={12}>
        <DatePicker
          placeholder={t('End date')}
          getPopupContainer={getPopupContainer}
          onChange={(date: Dayjs | null) => {
            if (date) {
              onChange(
                'until',
                date.add(1, 'day').startOf('day').format(DAYJS_FORMAT),
              );
            }
          }}
        />
      </Col>
    </Row>
  );
}
