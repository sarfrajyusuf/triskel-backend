import * as Model from '../../models';
import { WhereOptions, Transaction } from '../../models';
import * as UserInterface from './user.interface';
import * as CM from '../../constant/response';
class UserHelper {
  getUserRow = async (
    payload: WhereOptions<UserInterface.FIND_USER_ROW_PAYLOAD>
  ) => {
    try {
      return await Model.User.findOne({
        where: payload,
        attributes: { exclude: ['password'] },
        raw: true,
      });
    } catch (error) {
      throw error;
    }
  };

  getUserPassword = async (
    payload: WhereOptions<UserInterface.FIND_USER_ROW_PAYLOAD>
  ) => {
    try {
      return await Model.User.findOne({
        where: payload,
        attributes: ['userId', 'password'],
        raw: true,
      });
    } catch (error) {
      throw error;
    }
  };

  getOtpRow = async (payload: WhereOptions<UserInterface.OTP_ROW_PAYLOAD>) => {
    try {
      return await Model.Otp.findOne({
        where: payload,
        raw: true,
      });
    } catch (error) {
      throw error;
    }
  };

  updateOtp = async (
    findRowPayload: WhereOptions<UserInterface.OTP_ROW_PAYLOAD>,
    updatedPayload: UserInterface.UPDATE_OTP_PAYLOAD,
    initTransaciton?: Transaction
  ) => {
    return await Model.Otp.update(updatedPayload, {
      where: findRowPayload,
      transaction: initTransaciton,
    })
      .then((result: number[]) => {
        if (result[0] == 0) {
          return false;
        } else {
          return true;
        }
      })
      .catch((error) => {
        throw error;
      });
  };

  createNewOtpRow = async (
    payload: UserInterface.CREATE_OTP_PAYLOAD,
    initTransaciton?: Transaction
  ) => {
    return await Model.Otp.create(payload, { transaction: initTransaciton })
      .then(() => {
        return true;
      })
      .catch((error) => {
        throw error;
      });
  };

  destroyOtp = async (
    findRowPayload: WhereOptions<UserInterface.DESTROY_OTP_PAYLOAD>,
    initTransaciton?: Transaction
  ) => {
    return await Model.Otp.destroy({
      where: findRowPayload,
      ...(initTransaciton ? { transaction: initTransaciton } : {}),
    })
      .then((result: number) => {
        if (result === 0) {
          return false;
        } else {
          return true;
        }
      })
      .catch((error) => {
        throw error;
      });
  };

  createUserRow = async (
    payload: UserInterface.CREATE_USER_PAYLOAD,
    initTransaction?: Transaction
  ) => {
    console.log('CREATE NEW USER ROW', payload);
    try {
      return await Model.User.create(payload, { transaction: initTransaction });
    } catch (error) {
      throw error;
    }
  };

  updateUserRow = async (
    findRowPayload: WhereOptions<UserInterface.UPDATE_USER_ROW_PAYLOAD>,
    updatedPayload: UserInterface.UPDATE_USER_PAYLOAD,
    initTransaciton?: Transaction
  ) => {
    try {
      const result = await Model.User.update(updatedPayload, {
        where: findRowPayload,
        transaction: initTransaciton,
      });
      if (result[0] == 0) {
        return false;
      } else {
        return true;
      }
    } catch (error) {
      return false;
    }
  };

  getContactUsInfo = async () => {
    try {
      return await Model.AdminContact.findOne({
        attributes: [
          'twitterUrl',
          'instagramUrl',
          'linkedInUrl',
          'countryCode',
          'supportPhoneNumber',
          'supportEmail',
        ],
        raw: true,
      });
    } catch (error) {
      throw error;
    }
  };
}
export default new UserHelper();
