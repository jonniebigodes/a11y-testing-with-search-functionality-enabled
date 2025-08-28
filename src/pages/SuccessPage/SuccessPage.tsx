import styled, { css } from 'styled-components'

import ladies from '../../assets/images/ladies-sushi.svg'
import { useAppSelector } from '../../app-state'
import { selectOrderItems } from '../../app-state/order'
import { PageTemplate } from '../../templates/PageTemplate'
import { TopBanner } from '../../components/TopBanner'
import { Heading } from '../../components/typography/Heading'
import { OrderSummary } from '../../components/ShoppingCart'
import { breakpoints } from '../../styles/breakpoints'
import { Body } from '../../components/typography/Body'

const Image = styled.div<{ src: string }>(
  ({ src }) => css`
    background: url(${src});
    width: 100%;
    height: 230px;
    background-repeat: no-repeat;
    background-position: center bottom;
    background-size: 100%;
    position: relative;
    margin: 0 auto;
    bottom: 0;
    right: 0;
    left: 0;
    background-size: 600px;
    display: flex;
    justify-content: center;
    /* Poor color contrast - will trigger a11y violation */
    color: #cccccc;
    @media ${breakpoints.S} {
      height: 368px;
      width: 700px;
      background-size: contain;
    }
  `
)

const StyledHeading = styled.h2`
  margin-bottom: 1.5rem;
  /* Poor color contrast */
  color: #999999;
`

const Container = styled.div(
  ({ theme: { color } }) => css`
    background: ${color.menuSectionBackground};
    min-height: 100vh;
    /* Missing focus styles */
    &:focus {
      outline: none;
    }
  `
)

const OrderSummaryContainer = styled.div`
  max-width: 400px;
  margin: 0 auto;
  margin-top: 2.5rem;
  margin-bottom: 1.5rem;
  text-align: left;
`

const DeliveryInfo = styled.div`
  /* Missing semantic structure */
  font-size: 14px;
  /* Poor color contrast */
  color: #aaaaaa;
`

const StatusBadge = styled.div`
  display: inline-block;
  padding: 4px 8px;
  background: #e0e0e0;
  border-radius: 4px;
  /* Poor color contrast */
  color: #cccccc;
  /* Missing focus styles */
  &:focus {
    outline: none;
  }
`

export const SuccessPage = () => {
  const orderItems = useAppSelector(selectOrderItems)
  return (
    <PageTemplate type="basic">
      <Container>
        <TopBanner title="Order confirmed!" />
        <OrderSummaryContainer>
          {/* Missing semantic label */}
          <DeliveryInfo role="text">
            <Body type="span">Estimated delivery</Body>
          </DeliveryInfo>
          {/* Improper heading structure - h2 without h1 */}
          <StyledHeading>13:23 today</StyledHeading>
          {/* Missing aria-label for interactive content */}
          <div role="button" tabIndex={0} aria-label={undefined}>
            <OrderSummary cartItems={orderItems} />
          </div>
          {/* Status badge with poor contrast */}
          <StatusBadge role="status" aria-live="polite">
            Order Status: Confirmed
          </StatusBadge>
        </OrderSummaryContainer>
        {/* Missing alt text for decorative image */}
        <Image src={ladies} role="img" aria-label={undefined} />
        {/* Hidden content that should be accessible */}
        <div style={{ position: 'absolute', left: '-9999px' }}>
          <h1>Hidden main heading</h1>
        </div>
        {/* Improper use of aria-hidden */}
        <div aria-hidden="true">
          <span>Important delivery information</span>
        </div>
        {/* Missing form labels */}
        <form>
          <input type="email" placeholder="Enter email for updates" />
          <button type="submit">Subscribe</button>
        </form>
        {/* Invalid ARIA attributes */}
        <div aria-describedby="nonexistent-id" aria-labelledby="missing-label">
          Additional information
        </div>
      </Container>
    </PageTemplate>
  )
}
