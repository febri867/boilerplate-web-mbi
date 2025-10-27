import Fetcher from '../fetcher';
import RepositoryImpl from '../repositoryImpl';

const loginChallangeMock = '9889j9uerngf-0oek2jeufhpiejf0wr4f';

const sendOtpPayloadMock = {
  mobile_number: '081310634886',
  device_id: '1111111',
  client_id: 'qa.test',
  partner_account_id: 'yoga',
};

const verifyOtpPayloadMock = {
  mobile_number: '081310634886',
  otp_code: '1111111',
  client_id: 'qa.test',
};

const verifyPasscodePayloadMock = {
  mobile_number: '081310634886',
  passcode: '1111111',
  device_id: '1111111',
  client_id: 'qa.test',
};

const challengePayloadMock = {
  challenge: 'a90632ae45f7425ea65299a1a52f0522',
};

// jest.mock('@ory/hydra-client', () => ({
//   AdminApi: {
//     web_payment_links_and_info: {
//       redirectUrl: {},
//     },
//   },
//   Configuration: =
// }));

// const loginChallangeResponseMock = 'success';

describe('Repository Linkage Tests Group', () => {
  let fetcher: any, repositoryImpl: any;

  beforeEach(function () {
    fetcher = new Fetcher();
    repositoryImpl = new RepositoryImpl(fetcher);
  });

  // 1. Fetcher requestLoginChallenge Test
  it('1. Fetcher requestLoginChallenge Test', async () => {
    const results = fetcher.requestLoginChallenge({
      login_challenge: loginChallangeMock,
    });
    expect(results).rejects.toThrow();
  });

  // 2. Fetcher loginChallenge Test
  it('2. Fetcher loginChallenge Test', async () => {
    const results = fetcher.loginChallenge({
      login_challenge: loginChallangeMock,
    });
    expect(results).rejects.toThrow();
  });

  // 3. Fetcher requestSendOTP Test
  it('3. Fetcher requestSendOTP Test', async () => {
    const results = fetcher.requestSendOTP(sendOtpPayloadMock);
    expect(results).rejects.toThrow();
  });

  // 4. Fetcher sendOTP Test
  it('4. Fetcher sendOTP Test', async () => {
    const results = fetcher.sendOTP(sendOtpPayloadMock);
    expect(results).rejects.toThrow();
  });

  // 5. Fetcher requestResendOTP Test
  it('5. Fetcher requestResendOTP Test', async () => {
    const results = fetcher.requestResendOTP(sendOtpPayloadMock);
    expect(results).rejects.toThrow();
  });

  // 6. Fetcher resendOTP Test
  it('6. Fetcher resendOTP Test', async () => {
    const results = fetcher.resendOTP(sendOtpPayloadMock);
    expect(results).rejects.toThrow();
  });

  // 7. Fetcher requestVerifyOTP Test
  it('7. Fetcher requestVerifyOTP Test', async () => {
    const results = fetcher.requestVerifyOTP(verifyOtpPayloadMock);
    expect(results).rejects.toThrow();
  });

  // 8. Fetcher verifyOTP Test
  it('8. Fetcher verifyOTP Test', async () => {
    const results = fetcher.verifyOTP(verifyOtpPayloadMock);
    expect(results).rejects.toThrow();
  });

  // 9. Fetcher requestVerifyPasscode Test
  it('9. Fetcher requestVerifyPasscode Test', async () => {
    const results = fetcher.requestVerifyPasscode(verifyPasscodePayloadMock);
    expect(results).rejects.toThrow();
  });

  // 10. Fetcher verifyPasscode Test
  it('10. Fetcher verifyPasscode Test', async () => {
    const results = fetcher.verifyPasscode(verifyPasscodePayloadMock);
    expect(results).rejects.toThrow();
  });

  // 11. Fetcher requestAcceptConsent Test
  it('11. Fetcher requestAcceptConsent Test', async () => {
    const results = fetcher.requestAcceptConsent(loginChallangeMock);
    expect(results).rejects.toThrow();
  });

  // 12. Fetcher requestConsentReject Test
  it('12. Fetcher requestConsentReject Test', async () => {
    const results = fetcher.requestConsentReject(loginChallangeMock);
    expect(results).rejects.toThrow();
  });

  // 13. Fetcher linkageAccount Test
  it('13. Fetcher linkageAccount Test', async () => {
    const results = fetcher.linkageAccount(loginChallangeMock);
    expect(results).rejects.toThrow();
  });

  // 14. Fetcher requestValidateBindingData Test
  it('14. Fetcher requestValidateBindingData Test', async () => {
    const results = fetcher.requestValidateBindingData(loginChallangeMock);
    expect(results).rejects.toThrow();
  });

  // 15. Fetcher validateBindingData Test
  it('15. Fetcher validateBindingData Test', async () => {
    const results = fetcher.validateBindingData(loginChallangeMock);
    expect(results).rejects.toThrow();
  });

  // 16. Fetcher requestValidateUnBindingData Test
  it('16. Fetcher requestValidateUnBindingData Test', async () => {
    const results = fetcher.requestValidateUnBindingData(loginChallangeMock);
    expect(results).rejects.toThrow();
  });

  // 17. Fetcher validateUnBindingData Test
  it('17. Fetcher validateUnBindingData Test', async () => {
    const results = fetcher.validateUnBindingData(loginChallangeMock);
    expect(results).rejects.toThrow();
  });

  // 18. Fetcher requestValidateUnlinkOTP Test
  it('18. Fetcher requestValidateUnlinkOTP Test', async () => {
    const results = fetcher.requestValidateUnlinkOTP(verifyOtpPayloadMock);
    expect(results).rejects.toThrow();
  });

  // 19. Fetcher validateUnlinkOTP Test
  it('19. Fetcher validateUnlinkOTP Test', async () => {
    const results = fetcher.validateUnlinkOTP(verifyOtpPayloadMock);
    expect(results).rejects.toThrow();
  });

  // 20. Fetcher requestAcceptLoginRequest Test
  it('20. Fetcher requestAcceptLoginRequest Test', async () => {
    const results = fetcher.requestAcceptLoginRequest(challengePayloadMock, {});
    expect(results).rejects.toThrow();
  });

  // 21. Fetcher acceptLoginRequest Test
  it('21. Fetcher acceptLoginRequest Test', async () => {
    const results = fetcher.acceptLoginRequest(challengePayloadMock, {});
    expect(results).rejects.toThrow();
  });

  // 22. Fetcher requestGetConsent Test
  it('22. Fetcher requestGetConsent Test', async () => {
    const results = fetcher.requestGetConsent(challengePayloadMock, {});
    expect(results).rejects.toThrow();
  });
});
