import express, { type Express, type Request, type Response } from 'express';
import session from 'express-session';
import { mainRouter } from './routes/main.routes.js';
import { userRouter } from './routes/user.routes.js';
import type { IUser } from './models/user.model.js';
import {productRouter} from "./routes/product.routes.js";


declare module "express-session" {
  interface SessionData {
    user?: IUser | undefined;
  }
}

export namespace App {
    export const SECRET = "47249027";
    export const app: Express = express();

    export const init = () => {
		app.use(express.urlencoded({ extended: true }));
        app.set('view engine', 'ejs');
        app.set('view options', { rmWhitespace: true });
        app.set('views', 'src/views');
        app.use(session({
            secret: "une-cle-secrete",
            resave: false,
            saveUninitialized: false,
        }));
        app.use(express.static('src/public'));

        app.use(mainRouter);
        app.use(userRouter);
        app.use(productRouter);

        app.use((req: Request, res: Response) => {
            res.status(404).send('Page not found');
        });
    }


    export const start = async () => {
        /*try {
            await mongoose.connect('mongodb://admin:test@mongodb:27017/admin', {
                connectTimeoutMS: 3000,
            })
        } catch {
            console.error("Failed to connect to the database");
        }*/
        app.listen(3000, () => {
            console.log('Server is running on http://localhost:3000');
        });
    }
}

